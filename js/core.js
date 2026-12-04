/* Camino al B2 — core: namespace, storage, parsers, speech, helpers */
(function () {
  'use strict';
  const SP = (window.SP = window.SP || {});
  SP.units = {};          // id -> unit object
  SP.levelExams = {};     // level -> extra exam data (optional)
  SP.unit = function (u) { SP.units[u.id] = u; };

  /* ---------------- helpers ---------------- */
  SP.$ = (sel, root) => (root || document).querySelector(sel);
  SP.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  SP.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  SP.sample = (a, n) => SP.shuffle(a).slice(0, n);
  SP.today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  SP.dayNum = (iso) => Math.floor(new Date(iso + 'T12:00:00').getTime() / 86400000);
  SP.stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  /* normalise an answer for comparison */
  SP.norm = (s, keepAccents) => {
    s = String(s).toLowerCase().replace(/[¿¡?!.,;:"«»()…]/g, ' ').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
    return keepAccents ? s : SP.stripAccents(s).replace(/ñ/g, 'n');
  };
  /* compare: returns 'ok' | 'accent' | 'no' */
  SP.compare = (given, accepted) => {
    const list = Array.isArray(accepted) ? accepted : [accepted];
    const g1 = SP.norm(given, true), g2 = SP.norm(given, false);
    for (const a of list) if (SP.norm(a, true) === g1) return 'ok';
    for (const a of list) if (SP.norm(a, false) === g2 && SP.norm(given).length) return 'accent';
    return 'no';
  };

  /* ---------------- storage ---------------- */
  const KEY = 'caminoB2.v1';
  const blank = () => ({
    created: SP.today(), settings: { voice: '', rate: 0.9, strictAccents: false, freeNav: false, dailyGoal: 60, dialect: 'es-ES' },
    sections: {},   // "unitId:section" -> {best, done, date}
    tests: {},      // unitId or 'exam-A1' -> {best, passed, date}
    srs: {},        // cardId -> {u, es, en, due, ivl, ease, reps, lapses}
    time: {},       // date -> seconds
    writing: {},    // unitId -> text
    log: [],        // recent activity
    placement: null
  });
  SP.state = (() => {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.sections) { const b = blank(); s.settings = Object.assign(b.settings, s.settings); return Object.assign(b, s); } } catch (e) { }
    return blank();
  })();
  SP.save = () => { try { localStorage.setItem(KEY, JSON.stringify(SP.state)); } catch (e) { console.warn('save failed', e); } };
  SP.resetAll = () => { localStorage.removeItem(KEY); SP.state = blank(); };
  SP.logActivity = (text) => { SP.state.log.unshift({ d: SP.today(), t: text }); SP.state.log = SP.state.log.slice(0, 40); SP.save(); };

  /* ---------------- time tracking (active time only) ---------------- */
  let lastAct = Date.now();
  ['click', 'keydown', 'scroll', 'mousemove', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));
  setInterval(() => {
    if (document.visibilityState === 'visible' && Date.now() - lastAct < 120000) {
      const d = SP.today(); SP.state.time[d] = (SP.state.time[d] || 0) + 15; SP.save();
      if (SP.onTick) SP.onTick();
    }
  }, 15000);

  /* ---------------- parsers ---------------- */
  /* vocab: lines "es = en ; note", "# Group" headers */
  SP.parseVocab = (txt) => {
    const groups = []; let cur = { name: 'Words', items: [] };
    (txt || '').split('\n').map((l) => l.trim()).filter(Boolean).forEach((l) => {
      if (l.startsWith('#')) { if (cur.items.length) groups.push(cur); cur = { name: l.replace(/^#+\s*/, ''), items: [] }; return; }
      const [main, note] = l.split(' ; ');
      const i = main.indexOf(' = '); if (i < 0) return;
      cur.items.push({ es: main.slice(0, i).trim(), en: main.slice(i + 3).trim(), note: (note || '').trim() });
    });
    if (cur.items.length) groups.push(cur);
    return groups;
  };
  SP.vocabList = (u) => { if (!u._vocab) u._vocab = SP.parseVocab(u.vocab); return u._vocab.flatMap((g) => g.items); };

  /* dialogue lines: "A: spanish | english" */
  SP.parseLines = (txt) => (txt || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const m = l.match(/^([^:]{1,24}):\s*(.*)$/); let who = '', rest = l;
    if (m) { who = m[1].trim(); rest = m[2]; }
    const [es, en] = rest.split(' | ');
    return { who, es: (es || '').trim(), en: (en || '').trim() };
  });

  /* exercises: compact string notation (see docs/CONTENT_FORMAT.md) */
  SP.parseEx = (s) => {
    if (typeof s === 'object') return s;
    const p = s.split('|'); const t = p[0].trim();
    if (t === 'f') { // fill: text with {ans/alt} blanks; optional trailing "|hint"
      const text = p[1]; const blanks = []; text.replace(/\{([^}]+)\}/g, (_, a) => { blanks.push(a.split('/').map((x) => x.trim())); return ''; });
      return { type: 'fill', text, blanks, hint: p[2] || '', en: p[3] || '' };
    }
    if (t === 'm') { // multiple choice: q | *right | wrong ...
      const opts = p.slice(2).map((o) => o.trim()); const ans = opts.find((o) => o.startsWith('*'));
      return { type: 'mc', q: p[1].trim(), options: opts.map((o) => o.replace(/^\*/, '')), answer: (ans || opts[0]).replace(/^\*/, '') };
    }
    if (t === 't') return { type: 'tr', q: p[1].trim(), answers: p.slice(2).map((x) => x.trim()) }; // EN -> ES
    if (t === 'o') return { type: 'order', es: p[1].trim(), en: (p[2] || '').trim() };
    if (t === 'tf') return { type: 'mc', q: p[1].trim(), options: ['Verdadero', 'Falso'], answer: /^\s*[tv]/i.test(p[2]) ? 'Verdadero' : 'Falso', fixed: true };
    if (t === 'c') return { type: 'tr', q: 'Correct the mistake: «' + p[1].trim() + '»', answers: p.slice(2).map((x) => x.trim()), correct: true };
    return { type: 'mc', q: s, options: ['?'], answer: '?' };
  };

  /* ---------------- mini markdown for lessons ---------------- */
  const inline = (s) => SP.esc(s)
    .replace(/~~(.+?)~~/g, '<s>$1</s>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(.+?)__/g, '<u>$1</u>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<span class="es-inline" data-say="$1">$1</span>');
  SP.inline = inline;
  SP.md = (src) => {
    const out = []; const lines = (src || '').replace(/^\n+/, '').split('\n'); let i = 0;
    while (i < lines.length) {
      let l = lines[i];
      if (!l.trim()) { i++; continue; }
      if (/^#{2,3} /.test(l)) { out.push('<h3>' + inline(l.replace(/^#+ /, '')) + '</h3>'); i++; continue; }
      if (/^\s*\|/.test(l)) { // table
        const rows = []; while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())); i++; }
        const body = rows.filter((r) => !r.every((c) => /^-+$/.test(c)));
        out.push('<div class="tbl"><table><thead><tr>' + body[0].map((c) => '<th>' + inline(c) + '</th>').join('') + '</tr></thead><tbody>' +
          body.slice(1).map((r) => '<tr>' + r.map((c) => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
        continue;
      }
      if (/^>> /.test(l)) { // examples: >> es | en
        const ex = []; while (i < lines.length && /^>> /.test(lines[i])) { const [es, en] = lines[i].slice(3).split(' | '); ex.push(es.trim() ? '<li><button class="say" data-say="' + SP.esc(es.replace(/\*/g, '')) + '" title="Listen">🔊</button><span class="es">' + inline(es) + '</span>' + (en ? '<span class="en">' + inline(en) + '</span>' : '') + '</li>' : ''); i++; }
        out.push('<ul class="examples">' + ex.join('') + '</ul>'); continue;
      }
      if (/^> /.test(l)) { const b = []; while (i < lines.length && /^> /.test(lines[i])) { b.push(inline(lines[i].slice(2))); i++; } out.push('<div class="tip">' + b.join('<br>') + '</div>'); continue; }
      if (/^!> /.test(l)) { const b = []; while (i < lines.length && /^!> /.test(lines[i])) { b.push(inline(lines[i].slice(3))); i++; } out.push('<div class="warn">' + b.join('<br>') + '</div>'); continue; }
      if (/^\s*- /.test(l)) { const b = []; while (i < lines.length && /^\s*- /.test(lines[i])) { b.push('<li>' + inline(lines[i].replace(/^\s*- /, '')) + '</li>'); i++; } out.push('<ul>' + b.join('') + '</ul>'); continue; }
      const para = []; while (i < lines.length && lines[i].trim() && !/^(#{2,3} |\s*\||>> |> |!> |\s*- )/.test(lines[i])) { para.push(inline(lines[i])); i++; }
      out.push('<p>' + para.join(' ') + '</p>');
    }
    return out.join('\n');
  };

  /* ---------------- speech (TTS + recognition) ---------------- */
  const synth = window.speechSynthesis;
  SP.voices = [];
  const loadVoices = () => { if (!synth) return; SP.voices = synth.getVoices().filter((v) => /^es/i.test(v.lang)); };
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
  SP.pickVoice = (alt) => {
    const st = SP.state.settings; let vs = SP.voices;
    if (!vs.length) return null;
    if (st.voice) { const v = vs.find((x) => x.name === st.voice); if (v && !alt) return v; }
    const pref = vs.filter((v) => v.lang.replace('_', '-').startsWith(st.dialect));
    const pool = pref.length ? pref : vs;
    return alt && pool.length > 1 ? pool[1] : (alt && vs.length > 1 ? vs.find((v) => v !== pool[0]) : pool[0]);
  };
  SP.speak = (text, opts) => new Promise((res) => {
    opts = opts || {};
    if (!synth) { res(); return; }
    const u = new SpeechSynthesisUtterance(String(text).replace(/[*_{}]/g, ''));
    u.lang = SP.state.settings.dialect || 'es-ES';
    const v = SP.pickVoice(opts.alt); if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = (opts.rate || SP.state.settings.rate || 0.9) * (opts.slow ? 0.7 : 1);
    u.pitch = opts.pitch || 1;
    u.onend = res; u.onerror = res;
    synth.speak(u);
  });
  SP.stopSpeech = () => { if (synth) synth.cancel(); };
  SP.hasRecognition = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  SP.listen = () => new Promise((res, rej) => {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) { rej(new Error('Speech recognition not supported in this browser (try Chrome or Edge).')); return; }
    const r = new R(); r.lang = SP.state.settings.dialect || 'es-ES'; r.interimResults = false; r.maxAlternatives = 3;
    r.onresult = (e) => res(Array.from(e.results[0]).map((a) => a.transcript));
    r.onerror = (e) => rej(new Error(e.error)); r.start();
  });
  /* word-level similarity 0..1 */
  SP.similarity = (a, b) => {
    const A = SP.norm(a).split(' '), B = SP.norm(b).split(' ');
    const dp = Array(A.length + 1).fill(0).map(() => Array(B.length + 1).fill(0));
    for (let i = 1; i <= A.length; i++) for (let j = 1; j <= B.length; j++) dp[i][j] = A[i - 1] === B[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[A.length][B.length] / Math.max(A.length, B.length);
  };

  /* global click-to-speak for anything with data-say */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-say]'); if (t) { e.preventDefault(); SP.stopSpeech(); SP.speak(t.getAttribute('data-say')); }
  });

  /* ---------------- lexicon (for tap-to-translate in readings) ---------------- */
  SP.lexicon = null;
  SP.buildLexicon = () => {
    const lex = {};
    if (SP.coreLexicon) SP.parseVocab(SP.coreLexicon).flatMap((g) => g.items).forEach((v) => { const k = v.es.toLowerCase(); if (!lex[k]) lex[k] = v.en; });
    const add = (es, en) => {
      const clean = es.replace(/\(.*?\)/g, '').replace(/^(el|la|los|las|un|una)\s+/i, '').trim().toLowerCase();
      if (!clean) return;
      if (!lex[clean]) lex[clean] = en;
      clean.split(/\s*\/\s*|,\s*/).forEach((k) => { k = k.trim(); if (k.length > 2 && !lex[k]) lex[k] = en; });
      const m = clean.match(/^(\S+)o\/a$/); if (m && !lex[m[1] + 'a']) lex[m[1] + 'a'] = en;
    };
    Object.values(SP.units).forEach((u) => {
      SP.vocabList(u).forEach((v) => add(v.es, v.en));
      if (u.reading && u.reading.gloss) SP.parseVocab(u.reading.gloss).flatMap((g) => g.items).forEach((v) => add(v.es, v.en));
    });
    if (SP.extraLexicon) SP.parseVocab(SP.extraLexicon).flatMap((g) => g.items).forEach((v) => add(v.es, v.en));
    SP.lexicon = lex;
  };
  SP.lookup = (word) => {
    if (!SP.lexicon) SP.buildLexicon();
    const w = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');
    if (!w) return null;
    const L = SP.lexicon; if (L[w]) return { w, en: L[w] };
    if (SP.morph && SP.morph.analyse) {
      try { const a = SP.morph.analyse(w).find((x) => x.lemma !== w && L[x.lemma]); if (a) return { w: a.lemma, en: L[a.lemma], form: a.desc }; } catch (e) { }
    }
    // naive lemmatising guesses
    const tries = [];
    if (w.endsWith('es')) tries.push(w.slice(0, -2)); if (w.endsWith('s')) tries.push(w.slice(0, -1));
    if (/[ao]s?$/.test(w)) { tries.push(w.replace(/as?$/, 'o')); tries.push(w.replace(/os?$/, 'a')); }
    const verbEnds = ['o', 'as', 'a', 'amos', 'áis', 'an', 'es', 'e', 'emos', 'éis', 'en', 'imos', 'ís', 'é', 'aste', 'ó', 'asteis', 'aron', 'í', 'iste', 'ió', 'isteis', 'ieron', 'aba', 'abas', 'ábamos', 'aban', 'ía', 'ías', 'íamos', 'ían', 'ado', 'ido', 'ando', 'iendo', 'ará', 'erá', 'irá', 'ara', 'aras', 'áramos', 'aran', 'ase', 'ases', 'asen', 'iera', 'ieras', 'iéramos', 'ieran', 'iese', 'iesen', 'ado', 'ada', 'ados', 'adas', 'ido', 'ida', 'idos', 'idas', 'aría', 'ería', 'iría', 'aríamos', 'arían', 'erían', 'irían', 'e', 'es', 'en', 'a', 'as', 'an', 'emos', 'amos'];
    verbEnds.forEach((e) => { if (w.endsWith(e) && w.length - e.length >= 2) { const st0 = w.slice(0, -e.length); [st0, st0.replace(/ue(?!.*ue)/, 'o'), st0.replace(/ie(?!.*ie)/, 'e'), st0.replace(/i([^aeiou]+)$/, 'e$1'), st0.replace(/u([^aeiou]+)$/, 'o$1'), st0.replace(/(zc|g)$/, 'c'), st0.replace(/g$/, '')].forEach((st) => tries.push(st + 'ar', st + 'er', st + 'ir', st + 'arse', st + 'erse', st + 'irse')); } });
    for (const t of tries) if (L[t]) return { w: t, en: L[t] };
    return null;
  };
})();
