/* Camino al B2: Spanish morphology engine (verb conjugation, noun & adjective inflection).
   Rule-based, fully offline. SP.morph.verb(inf), SP.morph.noun(word), SP.morph.adjective(word), SP.morph.analyse(form). */
(function () {
  'use strict';
  const SP = window.SP = window.SP || {};
  const M = SP.morph = {};

  /* ======================= accents & stress ======================= */
  const ACC = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
  const UNACC = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' };
  const STRONG = 'aeoáéó';
  const isVowel = (c) => !!c && 'aeiouáéíóúü'.includes(c);
  const strip = (w) => w.replace(/[áéíóú]/g, (c) => UNACC[c]);
  M.strip = strip;

  function nuclei(w) {
    const res = []; const n = w.length;
    const silentU = (k) => w[k] === 'u' && k > 0 && (w[k - 1] === 'q' || w[k - 1] === 'g') && k + 1 < n && 'eiéí'.includes(w[k + 1]);
    const isNuc = (k) => (isVowel(w[k]) && !silentU(k)) || (w[k] === 'y' && k === n - 1 && k > 0 && isVowel(w[k - 1]));
    let i = 0;
    while (i < n) {
      if (!isNuc(i)) { i++; continue; }
      let j = i + 1;
      while (j < n && isNuc(j)) {
        const p = w[j - 1], q = w[j];
        if (STRONG.includes(p) && STRONG.includes(q)) break;
        if ('íú'.includes(p) || 'íú'.includes(q)) break;
        j++;
      }
      res.push([i, j]); i = j;
    }
    return res;
  }
  function nucStress(w, nu) {
    const [s, e] = nu;
    for (let k = s; k < e; k++) if ('áéíóú'.includes(w[k])) return k;
    for (let k = s; k < e; k++) if (STRONG.includes(w[k])) return k;
    let k = e - 1; if (w[k] === 'y' && k > s) k--; return k;
  }
  const naturalNuc = (w, N) => (N <= 1 ? 0 : /[aeiouns]$/.test(strip(w)) ? N - 2 : N - 1);
  M.stressPos = function (w) {
    const m = w.search(/[áéíóú]/); if (m >= 0) return m;
    const nu = nuclei(w); if (!nu.length) return -1;
    return nucStress(w, nu[naturalNuc(w, nu.length)]);
  };
  /* rewrite `word` so that the stress falls on character index `pos` (adds/removes written accent) */
  M.restress = function (word, pos) {
    const w = strip(word);
    if (pos < 0 || pos >= w.length) return w;
    const c = w[pos];
    if (!'aeiou'.includes(c)) return w;
    const nu = nuclei(w);
    const idx = nu.findIndex(([s, e]) => pos >= s && pos < e);
    if (idx < 0) return w;
    const [s, e] = nu[idx];
    const put = () => w.slice(0, pos) + ACC[c] + w.slice(pos + 1);
    if ('iu'.includes(c)) { for (let k = s; k < e; k++) if ('aeo'.includes(w[k])) return put(); }
    if (idx !== naturalNuc(w, nu.length)) return put();
    return w;
  };
  /* attach a prefix and/or suffix to a stressed form, keeping the stress where it was */
  M.attach = function (form, suffix, prefix) {
    prefix = prefix || ''; suffix = suffix || '';
    const pos = M.stressPos(form);
    return M.restress(prefix + form + suffix, pos + prefix.length);
  };
  const accLast = (s) => s.replace(/([aeiou])([^aeiou]*)$/, (m, v, c) => ACC[v] + c);

  /* ======================= verb data ======================= */
  const P6 = ['yo', 'tú', 'él / ella / usted', 'nosotros/as', 'vosotros/as', 'ellos / ellas / ustedes'];
  M.PERSONS = P6;
  const BOOT = [true, true, true, false, false, true];
  const EN = {
    pres: { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] },
    pret: { ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'], ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'] },
    impf: { ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'], ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'] },
    subj: { ar: ['e', 'es', 'e', 'emos', 'éis', 'en'], er: ['a', 'as', 'a', 'amos', 'áis', 'an'], ir: ['a', 'as', 'a', 'amos', 'áis', 'an'] }
  };
  const FUT = ['é', 'ás', 'á', 'emos', 'éis', 'án'], COND = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
  const set = (s) => new Set(s.split(/\s+/).filter(Boolean));

  /* stem-changing verbs: ie (e>ie), ieI (-ir: e>ie, e>i), ue (o>ue), ueU (-ir: o>ue, o>u), i (e>i), jugar (u>ue), iie (i>ie) */
  const STEM = {};
  const addStem = (k, list) => list.split(/\s+/).filter(Boolean).forEach((v) => (STEM[v] = k));
  addStem('ie', 'acertar alentar apretar arrendar atravesar aterrar calentar cegar cerrar comenzar concertar confesar despertar desplegar desterrar empezar encerrar encomendar enterrar errar fregar gobernar helar manifestar merendar negar nevar pensar plegar quebrar recomendar regar renegar reventar segar sembrar sentar serrar sosegar temblar tentar tropezar ascender atender condescender contender defender descender desatender encender entender extender perder tender trascender verter querer');
  addStem('ieI', 'adherir advertir arrepentir consentir convertir diferir digerir divertir herir hervir inferir invertir mentir preferir presentir referir requerir resentir revertir sentir sugerir transferir venir');
  addStem('ue', 'acordar acostar almorzar aprobar avergonzar colgar comprobar consolar contar costar degollar demostrar descolgar descontar desollar encontrar esforzar forzar mostrar probar recordar reforzar renovar rodar rogar soldar soltar sonar soñar tostar tronar volar volcar absolver cocer conmover devolver disolver doler envolver llover moler morder mover oler poder promover remover resolver revolver soler torcer volver');
  addStem('ueU', 'dormir morir');
  addStem('i', 'ceñir competir concebir conseguir corregir decir derretir despedir desvestir elegir embestir expedir gemir impedir investir medir pedir perseguir proseguir reelegir rendir reñir repetir seguir servir teñir vestir');
  addStem('jugar', 'jugar');
  addStem('iie', 'adquirir inquirir');
  M.STEM = STEM;
  /* accent on i/u in the boot forms (envío, continúo, prohíbo, reúno) */
  const ACC_BOOT = set('enviar confiar fiar guiar variar criar desviar espiar esquiar vaciar ampliar liar resfriar enfriar averiar desafiar fotografiar telegrafiar actuar continuar graduar situar evaluar acentuar insinuar habituar efectuar exceptuar perpetuar devaluar valuar prohibir reunir rehusar aislar aullar maullar ahumar');
  const ZC_EXC = set('hacer deshacer rehacer satisfacer cocer recocer escocer mecer decir predecir contradecir bendecir maldecir');
  const IMPERSONAL = set('llover nevar granizar tronar lloviznar diluviar helar relampaguear amanecer anochecer atardecer');

  /* irregular verbs (overrides) */
  const IRR = {
    ser: { pres: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'], impf: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'], subj: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'], impTu: 'sé', ger: 'siendo', part: 'sido', vosPres: 'sos', vosImp: 'sé' },
    estar: { pres: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'], pretStem: 'estuv', subj: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'] },
    ir: { pres: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'], impf: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'], subj: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'], impTu: 've', impNos: 'vamos', ger: 'yendo', part: 'ido', vosPres: 'vas', vosImp: 'andá' },
    haber: { pres: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'], pretStem: 'hub', fut: 'habr', subj: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'], impTu: 'he', vosPres: 'has' },
    tener: { yo: 'tengo', sc: 'ie', pretStem: 'tuv', fut: 'tendr', impTu: 'ten' },
    venir: { yo: 'vengo', pretStem: 'vin', fut: 'vendr', impTu: 'ven' },
    poner: { yo: 'pongo', pretStem: 'pus', fut: 'pondr', impTu: 'pon', part: 'puesto' },
    hacer: { yo: 'hago', pretStem: 'hic', fut: 'har', impTu: 'haz', part: 'hecho' },
    decir: { yo: 'digo', pretStem: 'dij', fut: 'dir', impTu: 'di', part: 'dicho' },
    querer: { pretStem: 'quis', fut: 'querr' },
    poder: { pretStem: 'pud', fut: 'podr', ger: 'pudiendo' },
    saber: { yo: 'sé', subjStem: 'sep', pretStem: 'sup', fut: 'sabr' },
    caber: { yo: 'quepo', pretStem: 'cup', fut: 'cabr' },
    salir: { yo: 'salgo', fut: 'saldr', impTu: 'sal' },
    valer: { yo: 'valgo', fut: 'valdr' },
    traer: { yo: 'traigo', pretStem: 'traj' },
    caer: { yo: 'caigo' },
    oír: { yo: 'oigo', pres: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'], subjStem: 'oig' },
    dar: { pres: ['doy', 'das', 'da', 'damos', 'dais', 'dan'], pret: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'], subj: ['dé', 'des', 'dé', 'demos', 'deis', 'den'] },
    ver: { pres: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'], pret: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'], impf: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'], subjStem: 've', part: 'visto' },
    andar: { pretStem: 'anduv' },
    conducir: { pretStem: 'conduj' },
    reír: { pres: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'], pret: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'], subj: ['ría', 'rías', 'ría', 'riamos', 'riais', 'rían'], impTu: 'ríe', ger: 'riendo', part: 'reído', fut: 'reir', vosPres: 'reís', vosImp: 'reí' },
    oler: { sc: 'ue' },
    jugar: {},
    escribir: { part: 'escrito' }, cubrir: { part: 'cubierto' }, abrir: { part: 'abierto' }, romper: { part: 'roto' },
    morir: { part: 'muerto' }, volver: { part: 'vuelto' }, resolver: { part: 'resuelto' },
    imprimir: { part: ['impreso', 'imprimido'] }, proveer: { part: ['provisto', 'proveído'] }, pudrir: { part: 'podrido' },
    freír: { pres: ['frío', 'fríes', 'fríe', 'freímos', 'freís', 'fríen'], pret: ['freí', 'freíste', 'frio', 'freímos', 'freísteis', 'frieron'], subj: ['fría', 'frías', 'fría', 'friamos', 'friais', 'frían'], impTu: 'fríe', ger: 'friendo', part: ['frito', 'freído'], fut: 'freir', vosPres: 'freís', vosImp: 'freí' }
  };
  /* families: [regex, model] – the verb is conjugated like the model with a different prefix */
  const FAMILIES = [
    [/.+venir$/, 'venir'], [/.+tener$/, 'tener'], [/.+poner$/, 'poner'], [/^(des|re|contra)hacer$/, 'hacer'], [/^satisfacer$/, 'hacer'],
    [/^(pre|contra|des)decir$/, 'decir'], [/.+traer$/, 'traer'], [/.+salir$/, 'salir'], [/.+valer$/, 'valer'], [/^(de|re)caer$/, 'caer'],
    [/^(pre|entre|re)ver$/, 'ver'], [/.+ducir$/, 'conducir'], [/^(re|des|en|de)volver$/, 'volver'], [/.+solver$/, 'resolver'],
    [/^(son)reír$/, 'reír'], [/.+scribir$/, 'escribir'], [/.+cubrir$/, 'cubrir'], [/^(entre|re)abrir$/, 'abrir'], [/^(cor|inte)rromper$/, 'romper']
  ];
  const BENDECIR = set('bendecir maldecir');
  const FEM_EL = set('agua águila alma arma aula área hacha hambre ala ave haba hada habla alba ancla arca aria asa ansia acta hambre álgebra');

  function orthoClass(inf) {
    if (/guar$/.test(inf)) return 'guar';
    if (/car$/.test(inf)) return 'car';
    if (/gar$/.test(inf)) return 'gar';
    if (/zar$/.test(inf)) return 'zar';
    if (/guir$/.test(inf)) return 'guir';
    if (/quir$/.test(inf)) return 'quir';
    if (/g(er|ir)$/.test(inf)) return 'ger';
    if (/c(er|ir)$/.test(inf)) return 'cer';
    return '';
  }
  /* join stem + ending applying spelling changes. mode 'front' = only changes before e/i */
  function J(stem, end, oc, mode) {
    const f = end[0] || '';
    const front = 'eéií'.includes(f), back = 'aáoó'.includes(f);
    if (front) {
      if (oc === 'car' && /c$/.test(stem)) return stem.slice(0, -1) + 'qu' + end;
      if (oc === 'gar' && /g$/.test(stem)) return stem + 'u' + end;
      if (oc === 'zar' && /z$/.test(stem)) return stem.slice(0, -1) + 'c' + end;
      if (oc === 'guar' && /gu$/.test(stem)) return stem.slice(0, -1) + 'ü' + end;
    } else if (back && mode !== 'front') {
      if (oc === 'guir' && /gu$/.test(stem)) return stem.slice(0, -1) + end;
      if (oc === 'quir' && /qu$/.test(stem)) return stem.slice(0, -2) + 'c' + end;
      if (oc === 'ger' && /g$/.test(stem)) return stem.slice(0, -1) + 'j' + end;
      if (oc === 'cer' && /c$/.test(stem)) return stem.slice(0, -1) + 'z' + end;
    }
    return stem + end;
  }
  function lastIdx(s, chars) { for (let i = s.length - 1; i >= 0; i--) if (chars.includes(s[i])) return i; return -1; }
  function changeStem(stem, kind) {
    let i;
    if (kind === 'ie' || kind === 'ieI') { i = lastIdx(stem, 'e'); if (i < 0) return stem; return stem.slice(0, i) + (i === 0 ? 'ye' : 'ie') + stem.slice(i + 1); }
    if (kind === 'ue' || kind === 'ueU') {
      i = lastIdx(stem, 'o'); if (i < 0) return stem;
      const rep = i === 0 ? 'hue' : stem[i - 1] === 'g' ? 'üe' : 'ue';
      return stem.slice(0, i) + rep + stem.slice(i + 1);
    }
    if (kind === 'i') { i = lastIdx(stem, 'e'); return i < 0 ? stem : stem.slice(0, i) + 'i' + stem.slice(i + 1); }
    if (kind === 'jugar') { i = lastIdx(stem, 'u'); return stem.slice(0, i) + 'ue' + stem.slice(i + 1); }
    if (kind === 'iie') { i = lastIdx(stem, 'i'); return stem.slice(0, i) + 'ie' + stem.slice(i + 1); }
    return stem;
  }
  const raiseStem = (stem, kind) => {
    if (kind === 'ieI' || kind === 'i') { const i = lastIdx(stem, 'e'); return i < 0 ? stem : stem.slice(0, i) + 'i' + stem.slice(i + 1); }
    if (kind === 'ueU') { const i = lastIdx(stem, 'o'); return i < 0 ? stem : stem.slice(0, i) + 'u' + stem.slice(i + 1); }
    return stem;
  };
  const accentLastIU = (stem) => { const i = lastIdx(stem, 'iu'); return i < 0 ? stem : stem.slice(0, i) + ACC[stem[i]] + stem.slice(i + 1); };

  /* ======================= core builder ======================= */
  function build(inf, regular) {
    const typ = /ar$/.test(inf) ? 'ar' : /er$/.test(inf) ? 'er' : 'ir';
    const inf0 = strip(inf);
    const stem = inf0.slice(0, -2);
    const ov = regular ? {} : (IRR[inf] || {});
    const kind = regular ? null : (ov.sc || STEM[inf] || null);
    const oc = orthoClass(inf0);
    const vstem = typ !== 'ar' && /[aeiou]$/.test(stem) && !/(gu|qu)$/.test(stem);
    const uir = !regular && /uir$/.test(inf0) && !/(gu|qu)ir$/.test(inf0);
    const accBoot = !regular && ACC_BOOT.has(inf);
    const zc = !regular && !ov.yo && /[aeiou]c(er|ir)$/.test(inf0) && !ZC_EXC.has(inf);
    const ny = /(ñ|ll)$/.test(stem);
    const E = (t) => EN[t][typ];
    const bootStem = kind ? changeStem(stem, kind) : accBoot ? accentLastIU(stem) : stem;
    const raised = kind ? raiseStem(stem, kind) : stem;

    const pres = ov.pres ? ov.pres.slice() : E('pres').map((e, p) => {
      if (p === 0 && ov.yo) return ov.yo;
      if (p === 0 && zc) return stem.slice(0, -1) + 'zco';
      const s = BOOT[p] ? bootStem : stem;
      if (uir && BOOT[p]) return s + 'y' + e;
      return J(s, e, oc);
    });

    let pret;
    if (ov.pret) pret = ov.pret.slice();
    else if (ov.pretStem) {
      const s = ov.pretStem;
      pret = ['e', 'iste', 'o', 'imos', 'isteis', /j$/.test(s) ? 'eron' : 'ieron'].map((e, p) => (p === 2 && /c$/.test(s) ? s.slice(0, -1) + 'zo' : s + e));
    } else {
      pret = E('pret').map((e, p) => {
        const s = (p === 2 || p === 5) && typ === 'ir' ? raised : stem;
        if (vstem && (p === 2 || p === 5)) return s + (p === 2 ? 'yó' : 'yeron');
        if (vstem && !uir && /[aeo]$/.test(stem) && (p === 1 || p === 3 || p === 4)) e = 'í' + e.slice(1);
        if (ny && (p === 2 || p === 5)) e = e.replace(/^i/, '');
        return J(s, e, oc);
      });
    }

    const impf = ov.impf ? ov.impf.slice() : E('impf').map((e) => stem + e);
    const fs = ov.fut || inf0;
    const fut = FUT.map((e) => fs + e), cond = COND.map((e) => fs + e);

    let subj;
    if (ov.subj) subj = ov.subj.slice();
    else {
      const yo = pres[0];
      const special = !!(ov.yo || zc || uir || ov.subjStem);
      const yoStem = ov.subjStem || (yo.endsWith('o') ? yo.slice(0, -1) : stem);
      subj = E('subj').map((e, p) => {
        let s;
        if (special) s = yoStem;
        else if (kind || accBoot) s = BOOT[p] ? bootStem : (typ === 'ir' ? raised : stem);
        else s = stem;
        return J(s, e, oc, special ? 'front' : 'all');
      });
    }

    const b = pret[5].slice(0, -3); // hablaron → habla
    const sra = [b + 'ra', b + 'ras', b + 'ra', accLast(b) + 'ramos', b + 'rais', b + 'ran'];
    const sse = [b + 'se', b + 'ses', b + 'se', accLast(b) + 'semos', b + 'seis', b + 'sen'];
    const sfut = [b + 're', b + 'res', b + 're', accLast(b) + 'remos', b + 'reis', b + 'ren'];

    const impAff = [null, ov.impTu || pres[2], subj[2], ov.impNos || subj[3], inf.slice(0, -1) + 'd', subj[5]];
    const impNeg = [null, subj[1], subj[2], subj[3], subj[4], subj[5]];
    const ger = ov.ger || (typ === 'ar' ? stem + 'ando' : vstem ? stem + 'yendo' : (typ === 'ir' ? raised : stem) + (ny ? 'endo' : 'iendo'));
    let part = ov.part || (typ === 'ar' ? stem + 'ado' : /[aeo]$/.test(stem) ? stem + 'ído' : stem + 'ido');
    const parts = Array.isArray(part) ? part : [part];
    const vosPres = ov.vosPres || stem + { ar: 'ás', er: 'és', ir: 'ís' }[typ];
    const vosImp = ov.vosImp || accLast(inf0.slice(0, -1));
    return { inf, typ, kind, accBoot, zc, uir, oc, pres, pret, impf, fut, cond, subj, sra, sse, sfut, impAff, impNeg, ger, part: parts[0], parts, vosPres, vosImp };
  }

  /* family transform: re-prefix every form of the model */
  function familyOf(inf) {
    if (IRR[inf]) return null;
    for (const [re, model] of FAMILIES) if (re.test(inf) && inf !== model) return model;
    return null;
  }
  function commonSuffix(a, b) { let i = 0; while (i < a.length && i < b.length && a[a.length - 1 - i] === b[b.length - 1 - i]) i++; return i; }
  function transform(data, modelInf, inf) {
    const n = commonSuffix(modelInf, inf);
    const mp = modelInf.slice(0, modelInf.length - n), ap = inf.slice(0, inf.length - n);
    const tf = (f) => {
      if (f == null) return f;
      if (!f.startsWith(mp)) return f;
      const pos = M.stressPos(f);
      return M.restress(ap + f.slice(mp.length), pos - mp.length + ap.length);
    };
    const out = { inf, model: modelInf };
    for (const k of Object.keys(data)) {
      const v = data[k];
      out[k] = Array.isArray(v) ? v.map(tf) : typeof v === 'string' && k !== 'typ' && k !== 'oc' && k !== 'kind' ? tf(v) : v;
    }
    out.inf = inf;
    if (modelInf === 'decir') { out.impAff[1] = ap + 'dice'; }
    return out;
  }

  /* ======================= public: verb ======================= */
  const INF_RE = /^[a-záéíóúñü]*(ar|er|ir|ír)(se)?$/;
  M.isInfinitive = (w) => INF_RE.test(w);
  const REFL = ['me', 'te', 'se', 'nos', 'os', 'se'];
  let HABER = null;

  M.verb = function (input) {
    let w = String(input || '').trim().toLowerCase();
    if (!INF_RE.test(w)) return null;
    let refl = false;
    if (/(ar|er|ir|ír)se$/.test(w)) { refl = true; w = w.slice(0, -2); }
    if (w === 'reir' || w === 'oir' || w === 'freir' || w === 'sonreir') w = w.replace(/ir$/, 'ír');
    let d;
    const fam = BENDECIR.has(w) ? 'decir' : familyOf(w);
    if (fam) d = transform(build(fam), fam, w); else d = build(w);
    if (BENDECIR.has(w)) { // bendecir/maldecir: regular future, participle and imperative
      d.fut = FUT.map((e) => w + e); d.cond = COND.map((e) => w + e); d.part = w.replace(/ir$/, 'ido'); d.parts = [d.part, w.replace(/ecir$/, 'ito') + ' (adj.)']; d.impAff[1] = w.slice(0, -2).replace(/ec$/, 'ic') + 'e';
    }
    if (w === 'satisfacer') d.impAff[1] = 'satisfaz / satisface';
    const reg = build(w, true);
    if (!HABER) HABER = build('haber');
    const H = HABER;
    const part = d.part;
    const P = (arr) => arr.map((f) => f);
    const res = {
      inf: w + (refl ? 'se' : ''), base: w, refl, model: d.model || null, typ: d.typ,
      info: describe(w, d), impersonal: IMPERSONAL.has(w),
      ger: d.ger, part: d.part, parts: d.parts,
      tenses: []
    };
    const pr = (p) => (refl ? REFL[p] + ' ' : '');
    const simple = (id, arr, regArr) => res.tenses.push({ id, forms: arr.map((f, p) => (f == null ? null : pr(p) + f)), reg: regArr ? regArr.map((f, p) => (f == null ? null : pr(p) + f)) : null });
    const comp = (id, aux) => res.tenses.push({ id, forms: aux.map((a, p) => pr(p) + a + ' ' + part), compound: true });
    simple('pres', d.pres, reg.pres); simple('pret', d.pret, reg.pret); simple('impf', d.impf, reg.impf); simple('fut', d.fut, reg.fut); simple('cond', d.cond, reg.cond);
    comp('perf', H.pres); comp('plusc', H.impf); comp('futp', H.fut); comp('condp', H.cond); comp('ant', H.pret);
    simple('spres', d.subj, reg.subj); simple('sra', d.sra, reg.sra); simple('sse', d.sse, reg.sse);
    comp('sperf', H.subj); comp('splra', H.sra); comp('splse', H.sse);
    simple('sfut', d.sfut, reg.sfut); comp('sfutp', H.sfut);
    // imperative
    const aff = d.impAff.map((f, p) => {
      if (f == null || !refl) return f;
      if (p === 1 && f.includes(' / ')) return f.split(' / ').map((x) => M.attach(x, 'te')).join(' / ');
      if (p === 3) return M.restress(f.slice(0, -1) + 'nos', M.stressPos(f));
      if (p === 4) return w === 'ir' ? 'idos' : M.restress(f.slice(0, -1) + 'os', M.stressPos(f));
      return M.attach(f, REFL[p]);
    });
    if (refl && w === 'ir') aff[3] = 'vámonos';
    res.tenses.push({ id: 'imp', forms: aff, reg: refl ? null : reg.impAff });
    res.tenses.push({ id: 'impn', forms: d.impNeg.map((f, p) => (f == null ? null : 'no ' + (refl ? REFL[p] + ' ' : '') + f)) });
    res.vos = { pres: (refl ? 'te ' : '') + d.vosPres, imp: refl ? M.attach(d.vosImp, 'te') : d.vosImp };
    res.nonfinite = {
      inf: w + (refl ? 'se' : ''), ger: refl ? M.attach(d.ger, 'se') : d.ger, part: d.parts.join(' / '),
      infComp: 'haber' + (refl ? 'se' : '') + ' ' + part, gerComp: (refl ? 'habiéndose' : 'habiendo') + ' ' + part
    };
    res.peri = [
      ['Present continuous', H.pres.map((x, p) => pr(p) + ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'][p] + ' ' + d.ger)],
      ['Past continuous', H.pres.map((x, p) => pr(p) + ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'][p] + ' ' + d.ger)],
      ['Near future (ir a + inf.)', H.pres.map((x, p) => pr(p) + ['voy', 'vas', 'va', 'vamos', 'vais', 'van'][p] + ' a ' + w)]
    ];
    return res;
  };

  function describe(w, d) {
    const notes = [];
    const kindTxt = { ie: 'stem change e → ie', ieI: 'stem change e → ie (and e → i in some forms)', ue: 'stem change o → ue', ueU: 'stem change o → ue (and o → u in some forms)', i: 'stem change e → i', jugar: 'stem change u → ue', iie: 'stem change i → ie' };
    if (IRR[w] && (IRR[w].pres || IRR[w].pret || IRR[w].pretStem || IRR[w].yo || IRR[w].fut)) notes.push('irregular verb');
    if (d.model) notes.push('conjugated like ' + d.model);
    if (IRR[w] && IRR[w].part && Object.keys(IRR[w]).length === 1) notes.push('irregular past participle: ' + [].concat(IRR[w].part).join(' / '));
    if (d.kind) notes.push(kindTxt[d.kind]);
    if (d.zc) notes.push('-zc- in the yo form and present subjunctive (conozco type)');
    if (d.uir) notes.push('-y- inserted (construyo type)');
    if (d.accBoot) notes.push('written accent on i/u in some forms (envío / continúo type)');
    const ocTxt = { car: 'spelling: c → qu before e', gar: 'spelling: g → gu before e', zar: 'spelling: z → c before e', guar: 'spelling: gu → gü before e', guir: 'spelling: gu → g before a, o', ger: 'spelling: g → j before a, o', cer: d.zc ? '' : 'spelling: c → z before a, o', quir: 'spelling: qu → c before a, o' };
    if (d.oc && ocTxt[d.oc]) notes.push(ocTxt[d.oc]);
    if (!notes.length) notes.push('regular -' + d.typ + ' verb');
    if (IMPERSONAL.has(w)) notes.push('normally used only in the 3rd person singular (weather / time of day)');
    if (w === 'haber') notes.push('as "there is/are" it is impersonal: hay, había, hubo, habrá…');
    if (w === 'soler') notes.push('used mainly in the present and imperfect (suelo, solía) + infinitive');
    return notes;
  }

  /* tense metadata */
  M.TENSES = {
    pres: { mood: 'Indicativo', es: 'Presente', en: 'present: I speak / I am speaking', unit: 'a1u06' },
    pret: { mood: 'Indicativo', es: 'Pretérito indefinido (perfecto simple)', en: 'simple past: I spoke', unit: 'a2u02' },
    impf: { mood: 'Indicativo', es: 'Pretérito imperfecto', en: 'past habit/description: I used to speak, I was speaking', unit: 'a2u04' },
    fut: { mood: 'Indicativo', es: 'Futuro simple', en: 'I will speak', unit: 'a2u09' },
    cond: { mood: 'Indicativo', es: 'Condicional simple', en: 'I would speak', unit: 'a2u10' },
    perf: { mood: 'Indicativo', es: 'Pretérito perfecto (compuesto)', en: 'I have spoken', unit: 'a2u01' },
    plusc: { mood: 'Indicativo', es: 'Pretérito pluscuamperfecto', en: 'I had spoken', unit: 'b1u05' },
    futp: { mood: 'Indicativo', es: 'Futuro perfecto', en: 'I will have spoken', unit: 'b1u07' },
    condp: { mood: 'Indicativo', es: 'Condicional perfecto (compuesto)', en: 'I would have spoken', unit: 'b2u03' },
    ant: { mood: 'Indicativo', es: 'Pretérito anterior', en: 'I had spoken (literary, rare)', unit: null },
    spres: { mood: 'Subjuntivo', es: 'Presente de subjuntivo', en: '(that) I speak', unit: 'b1u01' },
    sra: { mood: 'Subjuntivo', es: 'Pretérito imperfecto de subjuntivo (-ra)', en: '(if) I spoke / (that) I spoke', unit: 'b2u01' },
    sse: { mood: 'Subjuntivo', es: 'Pretérito imperfecto de subjuntivo (-se)', en: 'same as -ra; more formal / Spain', unit: 'b2u01' },
    sperf: { mood: 'Subjuntivo', es: 'Pretérito perfecto de subjuntivo', en: '(that) I have spoken', unit: 'b1u02' },
    splra: { mood: 'Subjuntivo', es: 'Pretérito pluscuamperfecto de subjuntivo (-ra)', en: '(if) I had spoken', unit: 'b2u03' },
    splse: { mood: 'Subjuntivo', es: 'Pretérito pluscuamperfecto de subjuntivo (-se)', en: 'same as -ra', unit: 'b2u03' },
    sfut: { mood: 'Subjuntivo', es: 'Futuro de subjuntivo', en: 'archaic: legal texts and set phrases only', unit: null },
    sfutp: { mood: 'Subjuntivo', es: 'Futuro perfecto de subjuntivo', en: 'archaic', unit: null },
    imp: { mood: 'Imperativo', es: 'Imperativo afirmativo', en: 'commands: speak!', unit: 'a2u07' },
    impn: { mood: 'Imperativo', es: 'Imperativo negativo', en: "commands: don't speak!", unit: 'b1u03' }
  };

  /* ======================= nouns ======================= */
  const NOUN_F = set('mano foto moto radio libido seo flor labor coliflor sal miel piel cal señal catedral cárcel col sed pared red merced ley luz voz vez paz nariz raíz cruz codorniz perdiz lombriz cicatriz actriz emperatriz matriz imagen razón sartén clase calle noche leche carne gente llave nube fuente frase sangre suerte muerte parte tarde torre nieve fe hambre');
  const NOUN_M = set('día mapa planeta cometa sofá tranvía problema sistema tema idioma programa clima drama esquema poema dilema síntoma panorama diagrama teorema emblema enigma dogma estigma fantasma pijama plasma prisma trauma aroma crucigrama telegrama holograma lema reuma sofá');
  const PL_IRR = { carácter: 'caracteres', régimen: 'regímenes', espécimen: 'especímenes', club: 'clubes', sándwich: 'sándwiches', álbum: 'álbumes', currículum: 'currículums', test: 'tests', fax: 'faxes', rey: 'reyes', ley: 'leyes', buey: 'bueyes', virrey: 'virreyes', convoy: 'convoyes', jersey: 'jerséis', espray: 'espráis', menú: 'menús', champú: 'champús', papá: 'papás', mamá: 'mamás', sofá: 'sofás', pie: 'pies', no: 'noes', sí: 'síes', yo: 'yoes' };
  const PAIRS = { actor: 'actriz', emperador: 'emperatriz', rey: 'reina', príncipe: 'princesa', alcalde: 'alcaldesa', duque: 'duquesa', héroe: 'heroína', padre: 'madre', hombre: 'mujer', marido: 'mujer', yerno: 'nuera', padrino: 'madrina', caballo: 'yegua', toro: 'vaca', gallo: 'gallina', tigre: 'tigresa', jefe: 'jefa', presidente: 'presidenta', cliente: 'clienta', dependiente: 'dependienta', poeta: 'poetisa / la poeta', varón: 'mujer', macho: 'hembra', nene: 'nena' };

  M.plural = function (w) {
    w = w.trim();
    if (/\s/.test(w)) { const [h, ...rest] = w.split(' '); return M.plural(h) + ' ' + rest.join(' '); }
    if (PL_IRR[w]) return PL_IRR[w];
    const last = w.slice(-1);
    const nu = nuclei(w).length;
    if (/[aeiou]$/.test(last)) return w + 's';
    if (/[áéó]$/.test(last)) return w + 's';
    if (/[íú]$/.test(last)) return w + 'es';
    if (/[sx]$/.test(last)) {
      const pos = M.stressPos(w); const lastN = nuclei(w).slice(-1)[0];
      const stressedLast = nu === 1 || (lastN && pos >= lastN[0]);
      return stressedLast ? M.attach(w, 'es') : w;
    }
    if (last === 'z') return M.restress(strip(w).slice(0, -1) + 'ces', M.stressPos(w));
    if (last === 'y') return nu === 1 ? w + 'es' : M.attach(w.slice(0, -1), 'is');
    if (/[lrndj]$/.test(last) || /ch$/.test(w)) return M.attach(w, 'es');
    return w + 's';
  };
  const startsWithStressedA = (w) => /^h?[aá]/.test(w) && (() => { const nu = nuclei(w); if (!nu.length) return false; const pos = M.stressPos(w); return pos >= nu[0][0] && pos < nu[0][1]; })();
  M.guessGender = function (w) {
    if (NOUN_F.has(w)) return { g: 'f', sure: true };
    if (NOUN_M.has(w)) return { g: 'm', sure: true };
    if (/(ción|sión|dad|tad|tud|umbre|triz|sis|itis)$/.test(w)) return { g: 'f', sure: true, rule: 'nouns ending in -ción, -sión, -dad, -tad, -tud, -umbre and -sis are feminine' };
    if (/a$/.test(w)) return { g: 'f', sure: false, rule: 'most nouns ending in -a are feminine (exceptions: el día, el mapa, el problema…)' };
    if (/o$/.test(w)) return { g: 'm', sure: false, rule: 'most nouns ending in -o are masculine (exceptions: la mano, la foto, la moto…)' };
    if (/(aje|or|án|ón|ambre)$/.test(w)) return { g: 'm', sure: false, rule: 'nouns ending in -aje, -or, -ón are usually masculine (but la flor, la razón…)' };
    if (/e$/.test(w)) return { g: '?', sure: false, rule: 'nouns ending in -e can be either gender: learn them with the article' };
    return { g: 'm', sure: false, rule: 'nouns ending in a consonant are more often masculine, but there are many exceptions' };
  };
  M.diminutive = function (w, g) {
    const b = strip(w);
    const fem = g === 'f';
    const fix = (s) => (/gu$/.test(s) ? s.slice(0, -1) + 'ü' : s.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c'));
    if (/[ao]$/.test(b) && !/[áó]$/.test(w)) { const base = b.slice(0, -1); return fix(base) + (b.endsWith('a') ? 'ita' : 'ito'); }
    if (/e$/.test(b)) return b + (fem ? 'cita' : 'cito');
    const syl = nuclei(w).length;
    if (/[nr]$/.test(b) && syl > 1) return b + (fem ? 'cita' : 'cito');
    if (syl === 1) return fix(b) + (fem ? 'ecita' : 'ecito');
    return fix(b) + (fem ? 'ita' : 'ito');
  };
  M.augmentative = function (w, g) {
    const b = strip(w).replace(/[aeo]$/, '');
    return [b + (g === 'f' ? 'ona' : 'ón'), b + (g === 'f' ? 'aza' : 'azo')];
  };

  /* lexicon-derived word lists (built lazily from the course vocabulary) */
  let LEX = null;
  function lex() {
    if (LEX) return LEX;
    LEX = { nouns: {}, adjs: {}, verbs: {}, en: {} };
    const units = Object.values(SP.units || {});
    const addNoun = (art, word, en) => {
      word = word.trim(); if (!word || /[()…+]/.test(word)) return;
      const g = /^(el|los|un)$/.test(art) && !FEM_EL.has(word) ? 'm' : 'f';
      const pl = /^(los|las)$/.test(art);
      const cur = LEX.nouns[word];
      if (cur && cur.g !== g) cur.g = 'mf'; else if (!cur) LEX.nouns[word] = { g, pl, en };
    };
    const items = units.flatMap((u) => (SP.vocabList ? SP.vocabList(u) : []));
    if (SP.extraLexicon && SP.parseVocab) SP.parseVocab(SP.extraLexicon).forEach((g) => g.items.forEach((v) => items.push(v)));
    items.forEach((v) => {
      const en = v.en;
      const es = v.es.replace(/\s*;.*$/, '');
      const parts = es.split(/\s*\/\s*|,\s*/);
      // "el/la cliente" pattern
      const ella = es.match(/^el\/la\s+(.+)$/); if (ella) { LEX.nouns[ella[1].trim()] = { g: 'mf', en }; return; }
      let lastArt = null;
      parts.forEach((p) => {
        const m = p.match(/^(el|la|los|las|un|una)\s+(.+)$/);
        if (m) { lastArt = m[1]; addNoun(m[1], m[2].replace(/\s*\(.*?\)\s*/g, ''), en); }
      });
      if (/^to\s/.test(en)) {
        const clean = es.replace(/\s*\(.*?\)\s*/g, ' ').trim();
        const vm = clean.match(/^([a-záéíóúñü]+(?:ar|er|ir|ír)(?:se)?)(?:\s*\+.*)?$/);
        if (vm && !LEX.verbs[vm[1]]) LEX.verbs[vm[1]] = en;
        else if (!vm) { const fw = clean.match(/^([a-záéíóúñü]+(?:ar|er|ir|ír)(?:se)?)\s/); if (fw && LEX.verbs[fw[1]] === undefined) LEX.verbs[fw[1]] = ''; }
      }
      const am = es.match(/^([a-záéíóúñü]+)\/(a|ona|ora|esa|ana|ola|ina)$/);
      const am2 = es.match(/^([a-záéíóúñü]+)\/([a-záéíóúñü]+)$/);
      if (am2 && /a$/.test(am2[2]) && am2[2].startsWith(strip(am2[1]).replace(/o$/, '')) && !LEX.adjs[am2[1]]) LEX.adjs[am2[1]] = en;
      if (am && !/^(el|la)\s/.test(es)) LEX.adjs[am[1]] = en;
      else if (!lastArt && /^[a-záéíóúñü]+$/.test(es) && !/^to\s/.test(en) && !LEX.verbs[es] && /^(?!the\b)/.test(en)) {
        if (/(o|e|l|z|ista|ble|r|n|s)$/.test(es) && en.split(' ').length <= 4) LEX.adjs[es] = LEX.adjs[es] || en;
      }
    });
    Object.keys(IRR).concat(Object.keys(STEM)).forEach((v) => { if (!LEX.verbs[v]) LEX.verbs[v] = ''; });
    ACC_BOOT.forEach((v) => { if (!LEX.verbs[v]) LEX.verbs[v] = ''; });
    return LEX;
  }
  M.lexicon = lex;

  M.noun = function (input) {
    let w = String(input || '').trim().toLowerCase().replace(/^(el|la|los|las|un|una|unos|unas)\s+/, '');
    if (!w) return null;
    const L = lex();
    let info = L.nouns[w];
    let fromPlural = null;
    if (!info) { // maybe a plural
      for (const k in L.nouns) if (M.plural(k) === w) { fromPlural = w; w = k; info = L.nouns[k]; break; }
    }
    let g, sure = !!info, rule = '';
    if (info) g = info.g; else { const gg = M.guessGender(w); g = gg.g; sure = gg.sure; rule = gg.rule || ''; }
    const plOnly = info && info.pl;
    const sg = plOnly ? null : w;
    const pl = plOnly ? w : M.plural(w);
    const elFem = g === 'f' && startsWithStressedA(w);
    const art = (gen, plural, def) => {
      if (gen === 'mf') return plural ? (def ? 'los / las' : 'unos / unas') : (def ? 'el / la' : 'un / una');
      if (gen === '?') return plural ? (def ? 'los / las' : 'unos / unas') : (def ? 'el / la' : 'un / una');
      if (gen === 'm') return plural ? (def ? 'los' : 'unos') : (def ? 'el' : 'un');
      if (elFem && !plural) return def ? 'el' : 'un';
      return plural ? (def ? 'las' : 'unas') : (def ? 'la' : 'una');
    };
    let counterpart = null;
    if (PAIRS[w]) counterpart = PAIRS[w];
    else {
      const cands = [];
      if (/o$/.test(w)) cands.push(w.slice(0, -1) + 'a');
      if (/or$/.test(w)) cands.push(w + 'a');
      if (/(és|án|ón|ín)$/.test(w)) cands.push(strip(w) + 'a');
      for (const c of cands) if (L.nouns[c]) { counterpart = c; break; }
      const rev = Object.keys(PAIRS).find((k) => PAIRS[k] === w); if (rev) counterpart = rev;
    }
    return {
      word: w, fromPlural, g, sure, rule, en: (info && info.en) || (SP.lookup ? (SP.lookup(w) || {}).en : '') || '', plOnly, elFem,
      rows: [
        sg ? { label: 'Singular', def: art(g, false, true) + ' ' + sg, indef: art(g, false, false) + ' ' + sg, form: sg } : null,
        { label: 'Plural', def: art(g, true, true) + ' ' + pl, indef: art(g, true, false) + ' ' + pl, form: pl }
      ].filter(Boolean),
      counterpart, dim: sg ? M.diminutive(sg, g === 'f' ? 'f' : 'm') : null, aug: sg ? M.augmentative(sg, g === 'f' ? 'f' : 'm') : null
    };
  };

  /* ======================= adjectives ======================= */
  const ADJ_INVAR_COLOR = set('rosa naranja violeta lila malva beige turquesa fucsia caqui');
  const ADJ_INVAR_OR = set('mayor menor mejor peor superior inferior exterior interior anterior posterior ulterior');
  const NATION_ES = set('inglés francés holandés irlandés escocés japonés portugués danés finlandés libanés cordobés montañés burgués chino neozelandés galés tailandés congoleño senegalés');
  const SUP_IRR = { bueno: ['buenísimo', 'óptimo'], malo: ['malísimo', 'pésimo'], grande: ['grandísimo', 'máximo'], pequeño: ['pequeñísimo', 'mínimo'], antiguo: ['antiquísimo'], amable: ['amabilísimo'], nuevo: ['nuevísimo', 'novísimo'], fuerte: ['fortísimo', 'fuertísimo'], cierto: ['ciertísimo', 'certísimo'], pobre: ['pobrísimo', 'paupérrimo'], célebre: ['celebérrimo'], libre: ['librísimo', 'libérrimo'], fiel: ['fidelísimo', 'fielísimo'], simple: ['simplísimo'], joven: ['jovencísimo'], frío: ['friísimo', 'frísimo'], caliente: ['calentísimo', 'calientísimo'], valiente: ['valentísimo', 'valientísimo'], mucho: ['muchísimo'], poco: ['poquísimo'], cruel: ['cruelísimo', 'crudelísimo'], áspero: ['aspérrimo', 'asperísimo'], íntegro: ['integérrimo'], mísero: ['misérrimo'], pulcro: ['pulquérrimo', 'pulcrísimo'], sabio: ['sapientísimo'], ambiguo: ['ambigüísimo'], feliz: ['felicísimo'] };
  const APOCOPE = { bueno: 'buen', malo: 'mal', grande: 'gran', primero: 'primer', tercero: 'tercer', alguno: 'algún', ninguno: 'ningún', santo: 'san', cualquiera: 'cualquier', ciento: 'cien', uno: 'un', postrero: 'postrer' };
  const COMP_IRR = { bueno: ['mejor'], malo: ['peor'], grande: ['mayor (age, importance)', 'más grande (size)'], pequeño: ['menor (age)', 'más pequeño (size)'], alto: ['más alto', 'superior (formal: higher)'], bajo: ['más bajo', 'inferior (formal: lower)'], mucho: ['más'], poco: ['menos'] };
  const ADV_IRR = { bueno: 'bien', malo: 'mal' };

  M.superlative = function (w) {
    if (SUP_IRR[w]) return SUP_IRR[w];
    let b = strip(w);
    if (/ble$/.test(b)) return [b.slice(0, -3) + 'bilísimo'];
    if (/z$/.test(b)) return [b.slice(0, -1) + 'císimo'];
    if (/io$/.test(b) && !/ío$/.test(w)) return [b.slice(0, -2) + 'ísimo'];
    if (/[aeo]$/.test(b)) b = b.slice(0, -1);
    b = /gu$/.test(b) ? b.slice(0, -1) + 'ü' : b.replace(/c$/, 'qu').replace(/g$/, 'gu');
    if (/[nr]$/.test(b) && /e[nr]$/.test(strip(w)) && w.length <= 5) return [b + 'císimo'];
    return [b + 'ísimo'];
  };
  M.adjective = function (input) {
    let w = String(input || '').trim().toLowerCase();
    if (!w || /\s/.test(w)) return null;
    const L = lex();
    // normalise feminine/plural input to the masculine singular
    let lemma = w;
    if (!L.adjs[w]) {
      const tries = [];
      if (/as$/.test(w)) tries.push(w.slice(0, -2) + 'o', w.slice(0, -2));
      if (/os$/.test(w)) tries.push(w.slice(0, -1));
      if (/a$/.test(w)) tries.push(w.slice(0, -1) + 'o', w.slice(0, -1));
      if (/es$/.test(w)) tries.push(w.slice(0, -2), w.slice(0, -1));
      if (/s$/.test(w)) tries.push(w.slice(0, -1));
      for (const t of tries) { if (L.adjs[t]) { lemma = t; break; } const acc = t.replace(/([aeiou])([ns])$/, (m, v, c) => ACC[v] + c); if (L.adjs[acc]) { lemma = acc; break; } }
    }
    w = lemma;
    let ms = w, fs, mp, fp, gender = 'variable', note = '';
    if (ADJ_INVAR_COLOR.has(w)) { fs = w; mp = w + 's'; fp = w + 's'; gender = 'same'; note = 'colour words taken from nouns are often invariable: los zapatos rosa (also rosas).'; }
    else if (/o$/.test(w)) { fs = w.slice(0, -1) + 'a'; mp = w + 's'; fp = fs + 's'; }
    else if (/ote$/.test(w)) { fs = w.slice(0, -1) + 'a'; mp = w + 's'; fp = fs + 's'; }
    else if (/(és)$/.test(w) && (NATION_ES.has(w) || !['cortés', 'descortés'].includes(w))) { fs = strip(w) + 'a'; mp = M.plural(w); fp = fs + 's'; }
    else if (/(án|ín|ón)$/.test(w)) { fs = strip(w) + 'a'; mp = M.plural(w); fp = fs + 's'; }
    else if (/or$/.test(w) && !ADJ_INVAR_OR.has(w)) { fs = w + 'a'; mp = M.plural(w); fp = fs + 's'; }
    else if (w === 'español' || w === 'mongol') { fs = w + 'a'; mp = w + 'es'; fp = fs + 's'; }
    else { fs = w; mp = M.plural(w); fp = mp; gender = 'same'; }
    const comp = COMP_IRR[w] || ['más ' + w];
    return {
      word: w, input: input, en: L.adjs[w] || (SP.lookup ? (SP.lookup(w) || {}).en : '') || '', gender, note,
      forms: { ms, fs, mp, fp },
      apocope: APOCOPE[w] || null,
      comparative: comp, inferior: 'menos ' + w, equality: 'tan ' + w + ' como',
      superlative: { rel: 'el / la / los / las más ' + w + ' (de)', abs: M.superlative(w) },
      adverb: ADV_IRR[w] || (fs.endsWith('mente') ? null : fs + 'mente'),
      dim: M.diminutive(w, 'm')
    };
  };

  /* ======================= reverse index: form → lemma ======================= */
  let INDEX = null;
  const LABEL = { pres: 'Presente', pret: 'Indefinido', impf: 'Imperfecto', fut: 'Futuro', cond: 'Condicional', spres: 'Presente de subjuntivo', sra: 'Imperfecto de subjuntivo', sse: 'Imperfecto de subjuntivo (-se)', imp: 'Imperativo' };
  M.buildIndex = function () {
    if (INDEX) return INDEX;
    INDEX = {};
    const add = (form, entry) => { if (!form) return; const k = form.toLowerCase(); (INDEX[k] = INDEX[k] || []).push(entry); };
    const L = lex();
    Object.keys(L.verbs).forEach((v) => {
      let r; try { r = M.verb(v.replace(/se$/, '')); } catch (e) { return; }
      if (!r) return;
      const lemma = v;
      r.tenses.forEach((t) => {
        if (t.compound || t.id === 'impn' || !LABEL[t.id]) return;
        t.forms.forEach((f, p) => { if (f) add(f.replace(/^(me|te|se|nos|os) /, ''), { type: 'verb', lemma, desc: LABEL[t.id] + ' · ' + P6[p], id: t.id, p }); });
      });
      add(r.ger, { type: 'verb', lemma, desc: 'Gerundio', id: 'ger' });
      r.parts.forEach((pp) => add(pp.split(' ')[0], { type: 'verb', lemma, desc: 'Participio', id: 'part' }));
      add(r.vos.pres, { type: 'verb', lemma, desc: 'Presente · vos', id: 'pres', p: 1 });
    });
    Object.keys(L.nouns).forEach((n) => { if (!/\s/.test(n)) add(M.plural(n), { type: 'noun', lemma: n, desc: 'plural' }); });
    Object.keys(L.adjs).forEach((a) => {
      const r = M.adjective(a); if (!r) return;
      const f = r.forms;
      if (f.fs !== a) add(f.fs, { type: 'adj', lemma: a, desc: 'feminine singular' });
      add(f.mp, { type: 'adj', lemma: a, desc: 'masculine plural' });
      if (f.fp !== f.mp) add(f.fp, { type: 'adj', lemma: a, desc: 'feminine plural' });
    });
    return INDEX;
  };
  /* what is this word? returns list of {type, lemma, desc} */
  M.analyse = function (word) {
    const w = String(word || '').trim().toLowerCase();
    if (!w) return [];
    const L = lex(); const out = [];
    if (L.verbs[w] !== undefined || (M.isInfinitive(w) && !L.nouns[w])) out.push({ type: 'verb', lemma: w, desc: 'infinitive' });
    if (L.nouns[w]) out.push({ type: 'noun', lemma: w, desc: 'noun' });
    if (L.adjs[w]) out.push({ type: 'adj', lemma: w, desc: 'adjective' });
    if (!out.length && /(oso|osa|ble|ivo|iva|al|ante|ente|ico|ica|ista|z|il|ísimo|ísima|ario|aria)$/.test(w) && !M.isInfinitive(w)) out.push({ type: 'adj', lemma: w, desc: 'adjective (guessed)' });
    const idx = M.buildIndex();
    (idx[w] || []).forEach((e) => { if (!out.some((o) => o.type === e.type && o.lemma === e.lemma && o.desc === e.desc)) out.push(e); });
    if (!out.length && /s$/.test(w)) { // unknown plural: guess the singular by rule
      const cands = /ces$/.test(w) ? [w.slice(0, -3) + 'z', w.slice(0, -1)] : [w.slice(0, -1), w.slice(0, -2)];
      const found = [];
      cands.forEach((c) => {
        if (c.length < 2) return;
        const acc = c.replace(/([aeiou])([ns])$/, (m, v, k) => ACC[v] + k);
        if (acc !== c && /(ón|án|ín|és|én)$/.test(acc) && nuclei(acc).length >= 2 && M.plural(acc) === w) found.push({ lemma: acc, acc: true });
        else if (M.plural(c) === w) found.push({ lemma: c });
      });
      const hasAcc = found.some((f) => f.acc);
      found.filter((f) => !hasAcc || f.acc || !/[aeiou]$/.test(f.lemma)).forEach((f) => { if (!out.some((o) => o.lemma === f.lemma)) out.push({ type: 'noun', lemma: f.lemma, desc: 'plural (guessed)' }); });
    }
    return out;
  };
  M.lemmaOf = function (word) {
    const a = M.analyse(word).filter((x) => x.lemma !== word.toLowerCase());
    return a.length ? a[0].lemma : null;
  };
})();
