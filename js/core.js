/* Camino al B2 — core: namespace, storage, parsers, speech, helpers */
(function () {
  'use strict';
  const SP = (window.SP = window.SP || {});
  SP.units = {};          // id -> unit object
  SP.levelExams = {};     // level -> extra exam data (optional)
  SP.unit = function (u) { SP.units[u.id] = u; };

  /* ---------------- helpers ---------------- */
  SP.$ = (sel, root) => (root || document).querySelector(sel);
  /* Special-character row for any field where the learner types Spanish.
     SP.charBar(target) → element. target: an input/textarea, or a function returning one.
     ⇧ (or Shift+click) gives capitals. Typing fires an 'input' event, so autosave/word counts update. */
  const CHAR_KEYS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡', '«', '»', '“', '”', '—'];
  SP.charBar = function (target) {
    const bar = document.createElement('div'); bar.className = 'accents'; bar.setAttribute('aria-label', 'Special characters');
    let upper = false;
    const shift = document.createElement('button'); shift.type = 'button'; shift.className = 'shift'; shift.textContent = '⇧'; shift.title = 'Capital letters (or hold Shift while clicking)'; shift.tabIndex = -1;
    const keys = CHAR_KEYS.map((k) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = k; b.tabIndex = -1; b.dataset.k = k;
      b.onmousedown = (e) => e.preventDefault(); // keep focus and caret in the field
      b.onclick = (e) => {
        const ae = document.activeElement;
        const el = ae && /^(INPUT|TEXTAREA)$/.test(ae.tagName) && bar.parentNode && bar.parentNode.contains(ae) ? ae : (typeof target === 'function' ? target() : target);
        if (!el || el.disabled || el.readOnly) return;
        const ch = upper !== e.shiftKey ? k.toUpperCase() : k;
        const s = el.selectionStart ?? el.value.length, en = el.selectionEnd ?? s;
        el.value = el.value.slice(0, s) + ch + el.value.slice(en); el.focus(); el.selectionStart = el.selectionEnd = s + ch.length;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        if (upper) setUpper(false);
      };
      return b;
    });
    const setUpper = (v) => { upper = v; shift.classList.toggle('on', v); keys.forEach((b) => { b.textContent = v ? b.dataset.k.toUpperCase() : b.dataset.k; }); };
    shift.onmousedown = (e) => e.preventDefault(); shift.onclick = () => setUpper(!upper);
    bar.appendChild(shift); keys.forEach((b) => bar.appendChild(b));
    return bar;
  };
  /* Accent suggestions while typing (like Windows text suggestions).
     Typing a e i o u n ? ! in a Spanish field (one that has a character row) shows a small bar at the caret:
     a→á, u→ú ü, n→ñ, ?→ ¿…? (adds ¿ at the start of the sentence) or ¿, !→ ¡…! or ¡.
     Click an option, or press Tab for the first one; ↑ enters the bar, ←/→ choose, Enter applies, Esc closes. */
  const HINTS = { a: ['á'], e: ['é'], i: ['í'], o: ['ó'], u: ['ú', 'ü'], n: ['ñ'], '?': [], '!': [] };
  const OPEN = { '?': '¿', '!': '¡' };
  let pop = null, cur = null;
  function hintsOn(el) {
    if (!el || !/^(INPUT|TEXTAREA)$/.test(el.tagName) || el.disabled || el.readOnly) return false;
    if (el.tagName === 'INPUT' && !/^(text|search)$/.test(el.type)) return false;
    for (let p = el.parentNode, i = 0; p && i < 4; p = p.parentNode, i++) if (Array.from(p.children || []).some((c) => c.classList && c.classList.contains('accents'))) return true;
    return false;
  }
  function sentenceStart(v, pos) { // index where the sentence containing pos starts (after . ! ? … or a line break, skipping spaces, dashes, quotes)
    let i = pos - 1; while (i >= 0 && !/[.!?¡¿…\n]/.test(v[i])) i--;
    let s = i + 1; while (s < pos && /[\s—–\-«"“'‘(]/.test(v[s])) s++;
    return s;
  }
  function caretXY(el, pos) {
    const cs = getComputedStyle(el), d = document.createElement('div');
    ['boxSizing', 'width', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
      'fontStyle', 'fontVariant', 'fontWeight', 'fontSize', 'lineHeight', 'fontFamily', 'textAlign', 'textTransform', 'textIndent', 'letterSpacing', 'wordSpacing', 'tabSize'].forEach((p) => { d.style[p] = cs[p]; });
    Object.assign(d.style, { position: 'absolute', visibility: 'hidden', top: '0', left: '-9999px', overflow: 'hidden', whiteSpace: el.tagName === 'TEXTAREA' ? 'pre-wrap' : 'pre', overflowWrap: 'break-word' });
    d.textContent = el.value.slice(0, pos); const sp = document.createElement('span'); sp.textContent = el.value.slice(pos, pos + 1) || '.'; d.appendChild(sp);
    document.body.appendChild(d); const x = sp.offsetLeft, y = sp.offsetTop; d.remove();
    const r = el.getBoundingClientRect(), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.3;
    return { x: Math.min(Math.max(r.left + x - el.scrollLeft, r.left), r.right - 20), y: r.top + y - el.scrollTop, lh, r };
  }
  function hideHints() { if (pop) pop.style.display = 'none'; cur = null; }
  function applyHint(o) {
    if (!cur || !o) return; const { el, pos, ch } = cur, v = el.value;
    let nv, caret;
    if (o.word != null) { // spelling: replace the word, keep the caret where it was relative to the text after it
      if (v.slice(o.start, o.end) !== o.orig) return hideHints();
      const after = el.selectionStart >= o.end ? el.selectionStart - o.end : 0;
      nv = v.slice(0, o.start) + o.word + v.slice(o.end); caret = o.start + o.word.length + after;
      hideHints(); el.value = nv; el.focus(); el.selectionStart = el.selectionEnd = caret;
      el.dispatchEvent(new Event('input', { bubbles: true })); return;
    }
    if (v[pos] !== ch) return hideHints();
    if (o.at != null) { nv = v.slice(0, o.at) + OPEN[ch] + v.slice(o.at); caret = pos + 2; }
    else { nv = v.slice(0, pos) + o.rep + v.slice(pos + 1); caret = pos + 1; }
    hideHints(); el.value = nv; el.focus(); el.selectionStart = el.selectionEnd = caret;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }
  const QWORD = /^(qu[eé]|c[oó]mo|d[oó]nde|ad[oó]nde|cu[aá]nd[oa]|cu[aá]l(es)?|qui[eé]n(es)?|cu[aá]nt[oa]s?|por qu[eé]|para qu[eé]|de qu[eé]|de d[oó]nde|verdad|no|vale|eh|en serio|de verdad)(?![a-záéíóúüñ])/i;
  function openOptions(v, pos, ch) { // where can ¿ / ¡ go? sentence start, and after the last comma
    const s = sentenceStart(v, pos), seg = v.slice(s, pos);
    if (seg.includes(OPEN[ch])) return null; // already opened
    if (!seg.trim()) return [{ k: OPEN[ch], rep: OPEN[ch] }];
    const words = (a, b) => v.slice(a, b).trim().split(/\s+/);
    const short = (a) => { const w = words(a, pos); return OPEN[ch] + w.slice(0, 2).join(' ') + (w.length > 2 ? '…' : '') + ch; };
    const out = [{ k: short(s), at: s }];
    const c = v.lastIndexOf(',', pos - 1);
    if (c >= s) {
      let a = c + 1; while (a < pos && /\s/.test(v[a])) a++;
      if (a < pos) { const alt = { k: '…, ' + short(a), at: a }; if (QWORD.test(v.slice(a, pos))) out.unshift(alt); else out.push(alt); }
    }
    out.push({ k: OPEN[ch], rep: OPEN[ch] });
    return out;
  }
  function drawHints() {
    if (!pop) {
      pop = document.createElement('div'); pop.className = 'hint-pop'; pop.setAttribute('role', 'listbox'); document.body.appendChild(pop);
      pop.addEventListener('mousedown', (e) => e.preventDefault());
      pop.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && cur) applyHint(cur.opts[+b.dataset.i]); });
    }
    pop.innerHTML = (cur.label ? '<span class="hp-lab"><s>' + SP.esc(cur.label) + '</s> →</span>' : '') + cur.opts.map((o, i) => '<button type="button" data-i="' + i + '" class="' + (cur.active && i === cur.sel ? 'on' : '') + '">' + SP.esc(o.k) + (i === 0 ? '<kbd>Tab</kbd>' : '') + '</button>').join('');
    pop.style.display = 'flex';
    const c = caretXY(cur.el, cur.pos), h = pop.offsetHeight, w = pop.offsetWidth;
    let top = c.y + c.lh + 4; if (top + h > innerHeight - 4) top = c.y - h - 4;
    pop.style.top = Math.max(4, top) + 'px'; pop.style.left = Math.max(4, Math.min(c.x - 6, innerWidth - w - 4)) + 'px';
  }
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (!e.inputType || e.isComposing) return; // our own synthetic events
    clearTimeout(idleT);
    if (e.inputType !== 'insertText' || !e.data || !hintsOn(el)) return hideHints();
    const ch = e.data[e.data.length - 1], lower = ch.toLowerCase();
    const pos = el.selectionStart - 1; if (el.value[pos] !== ch) return hideHints();
    // a word just ended: is it spelt right?
    const sp = /[\s,.;:?!)»”"…]/.test(ch) ? spellOptions(el, pos) : null;
    if (/[a-záéíóúüñ]/i.test(ch)) idleT = setTimeout(() => idleCheck(el), 1200);
    if (!HINTS[lower] && !sp) return hideHints();
    let opts = HINTS[lower] && !(SP.state && SP.state.settings && SP.state.settings.accentHints === false) ? (OPEN[ch] ? openOptions(el.value, pos, ch) : HINTS[lower].map((x) => ({ k: ch !== lower ? x.toUpperCase() : x, rep: ch !== lower ? x.toUpperCase() : x }))) : null;
    if (sp) opts = sp.opts.concat(opts || []);
    if (!opts || !opts.length) return hideHints();
    cur = { el, pos, ch, opts, sel: 0, active: false, label: sp ? sp.label : '' }; drawHints();
  }, true);
  /* ---------- spelling suggestions (js/spell.js): "amarilo" → amarillo, "el paragua" → el paraguas ---------- */
  let idleT = null;
  function spellOn(el) {
    if (!SP.spell || (SP.state && SP.state.settings && SP.state.settings.spellHints === false)) return false;
    return !el.closest('#t-run, #x-run, #pl-r, .no-spell'); // never in unit tests, level exams or the placement test
  }
  function spellOptions(el, end) { // suggestions for the word that ends at `end`
    if (!spellOn(el)) return null;
    const v = el.value; let start = end; while (start > 0 && /[a-záéíóúüñ]/i.test(v[start - 1])) start--;
    const word = v.slice(start, end); if (word.length < 3) return null;
    if (/[a-z0-9áéíóúüñ@_\/-]/i.test(v[start - 1] || '')) return null; // part of a number, address, etc.
    const first = start === sentenceStart(v, start);
    if (!first && word[0] !== word[0].toLowerCase()) return null; // a name
    const list = SP.spell.suggest(word); if (!list.length) return null;
    return { label: word, opts: list.map((w) => ({ k: w, word: w, start, end, orig: word })) };
  }
  function idleCheck(el) { // the last word of an answer is often never followed by a space
    if ((cur && (cur.el !== el || cur.label)) || document.activeElement !== el || el.selectionStart !== el.selectionEnd) return;
    const v = el.value, pos = el.selectionStart;
    if (/[a-záéíóúüñ]/i.test(v[pos] || '')) return; // caret is inside a word
    const sp = spellOptions(el, pos); if (!sp) return;
    if (SP.spell.isPrefix(sp.label)) return; // probably still typing ("paragua" → paraguas is offered after a space)
    const acc = cur ? cur.opts : []; // keep an accent offer for the last letter after the spelling ones
    cur = { el, pos: pos - 1, ch: v[pos - 1], opts: sp.opts.concat(acc), sel: 0, active: false, label: sp.label }; drawHints();
  }
  document.addEventListener('keydown', (e) => {
    if (!cur || e.target !== cur.el) return;
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); applyHint(cur.opts[cur.active ? cur.sel : 0]); return; }
    if (e.key === 'Escape') { e.preventDefault(); hideHints(); return; }
    if (!cur.active && e.key === 'ArrowUp') { e.preventDefault(); cur.active = true; cur.sel = 0; drawHints(); return; }
    if (cur.active) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); cur.sel = (cur.sel + (e.key === 'ArrowRight' ? 1 : cur.opts.length - 1)) % cur.opts.length; drawHints(); return; }
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); applyHint(cur.opts[cur.sel]); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); cur.active = false; drawHints(); return; }
    }
    if (!/^(Shift|Control|Alt|Meta|CapsLock)$/.test(e.key)) hideHints(); // typing on: the next input event decides again
  }, true);
  ['focusout', 'hashchange', 'resize'].forEach((ev) => window.addEventListener(ev, hideHints, true));
  window.addEventListener('scroll', () => { if (cur) hideHints(); }, true);
  document.addEventListener('mousedown', (e) => { if (cur && !(pop && pop.contains(e.target))) hideHints(); }, true);

  /* ---------- install as an app (PWA) ---------- */
  let installEvt = null;
  const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installHooks = [];
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; installHooks.forEach((f) => f()); });
  window.addEventListener('appinstalled', () => { installEvt = null; installHooks.forEach((f) => f()); });
  SP.installUI = function (btn, iosHint) { // shows the install button (Android/Chrome/Edge) or the iOS instructions
    if (!btn) return;
    const upd = () => {
      if (!document.body.contains(btn)) return;
      btn.hidden = standalone() || !installEvt;
      if (iosHint) iosHint.hidden = standalone() || !isIOS();
    };
    btn.onclick = async () => { if (!installEvt) return; installEvt.prompt(); try { await installEvt.userChoice; } catch (e) { /* dismissed */ } installEvt = null; upd(); };
    installHooks.push(upd); upd();
  };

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
  /* compare: returns 'ok' | 'accent' | 'no'.
     loose = true (translations): also accept equivalent phrasings, optional subject pronouns,
     regional synonyms, clitic position, numbers in digits and "por favor" anywhere. */
  SP.compare = (given, accepted, loose) => {
    const list = Array.isArray(accepted) ? accepted : [accepted];
    const g1 = SP.norm(given, true), g2 = SP.norm(given, false);
    if (!g2.length) return 'no';
    for (const a of list) if (SP.norm(a, true) === g1) return 'ok';
    if (loose) { const c1 = SP.canon(given, true); for (const a of list) if (SP.canon(a, true) === c1) return 'ok'; }
    for (const a of list) if (SP.norm(a, false) === g2) return 'accent';
    if (loose) { const c2 = SP.canon(given, false); for (const a of list) if (SP.canon(a, false) === c2) return 'accent'; }
    return 'no';
  };

  /* correction exercises: never accept the original mistake; when the mistake is only a capital
     letter or an accent, that difference has to be typed */
  SP.compareCorrection = (given, it) => {
    let r = SP.compare(given, it.answers, true);
    const w = it.wrong; if (!w || r === 'no') return r;
    const caseKey = (x) => String(x).replace(/[¿¡?!.,;:"«»()…]/g, ' ').replace(/\s+/g, ' ').trim();
    if (it.answers.some((a) => SP.norm(a, true) === SP.norm(w, true))) // capitalisation mistake
      return it.answers.some((a) => caseKey(a) === caseKey(given)) ? 'ok' : 'no';
    if (SP.norm(given, true) === SP.norm(w, true)) return 'no';
    if (r === 'accent' && it.answers.some((a) => SP.norm(a, false) === SP.norm(w, false))) return 'no'; // accent mistake
    return r;
  };

  /* ---------- word-order exercises: words and ¿ ? ¡ ! as separate tokens ---------- */
  SP.PUNCT_TOKENS = ['¿', '?', '¡', '!'];
  SP.orderTokens = (sentence) => {
    const out = [];
    String(sentence).trim().split(/\s+/).forEach((w) => {
      w = w.replace(/^["«“(]+|["»”)]+$/g, '');
      const lead = (w.match(/^[¿¡]+/) || [''])[0];
      let core = w.slice(lead.length);
      const trail = (core.match(/[?!.,;:…]+$/) || [''])[0];
      core = core.slice(0, core.length - trail.length);
      lead.split('').forEach((p) => out.push(p));
      if (core) out.push(core);
      trail.split('').filter((p) => '?!'.includes(p)).forEach((p) => out.push(p));
    });
    return out;
  };

  /* ---------- equivalence engine for translations ---------- */
  const EQUIV_PHRASES = [
    // asking someone's name
    ['cómo te llamas', 'cuál es tu nombre', 'cómo es tu nombre', 'tu nombre cuál es'],
    ['cómo se llama usted', 'cuál es su nombre', 'cómo es su nombre', 'cómo se llama'],
    ['cómo se llaman ustedes', 'cuáles son sus nombres', 'cómo se llaman'],
    ['cómo os llamáis', 'cuáles son vuestros nombres'],
    ['me llamo', 'mi nombre es'],
    // how are you
    ['qué tal', 'cómo estás', 'cómo te va', 'qué tal estás', 'cómo andas'],
    ['cómo está usted', 'cómo está', 'qué tal está usted', 'cómo le va'],
    ['cómo estáis', 'qué tal estáis'],
    ['cómo están ustedes', 'cómo están'],
    // age, time, price, toilet
    ['cuántos años tienes', 'qué edad tienes'],
    ['cuántos años tiene usted', 'qué edad tiene usted', 'cuántos años tiene', 'qué edad tiene'],
    ['qué hora es', 'qué horas son', 'tienes hora', 'tiene hora'],
    ['cuánto cuesta', 'cuánto es', 'cuánto vale', 'qué precio tiene'],
    ['cuánto cuestan', 'cuánto valen'],
    ['dónde está el baño', 'dónde está el servicio', 'dónde están los servicios', 'dónde está el aseo', 'dónde están los baños'],
    // greetings & courtesy
    ['buenos días', 'buen día'],
    ['adiós', 'chao', 'chau'],
    ['hasta luego', 'nos vemos', 'hasta la vista'],
    ['de nada', 'no hay de qué', 'por nada'],
    ['mucho gusto', 'encantado', 'encantada', 'un placer', 'es un placer', 'encantado de conocerte', 'encantada de conocerte', 'encantado de conocerle', 'encantada de conocerle', 'encantado de conocerla', 'encantada de conocerla', 'encantado de conocerlo', 'encantada de conocerlo', 'mucho gusto en conocerte', 'un placer conocerte', 'es un placer conocerte', 'encantados', 'encantadas', 'encantados de conocerte', 'encantadas de conocerte', 'encantados de conocerle'],
    ['no entiendo', 'no comprendo', 'no lo entiendo'],
    ['no lo sé', 'no sé'],
    ['de acuerdo', 'vale', 'ok', 'okey', 'está bien'],
    // regional vocabulary (Spain / Latin America)
    ['echo de menos', 'extraño'], ['echas de menos', 'extrañas'], ['echa de menos', 'extraña'], ['echamos de menos', 'extrañamos'], ['echáis de menos', 'extrañáis'], ['echan de menos', 'extrañan'],
    ['móvil', 'celular'], ['móviles', 'celulares'],
    ['ordenador', 'computadora', 'computador'], ['ordenadores', 'computadoras', 'computadores'],
    ['coche', 'carro', 'auto', 'automóvil'], ['coches', 'carros', 'autos', 'automóviles'],
    ['zumo', 'jugo'], ['zumos', 'jugos'], ['patatas', 'papas'], ['patata', 'papa'],
    ['gafas', 'lentes', 'anteojos'], ['billete', 'boleto'], ['billetes', 'boletos'],
    ['camarero', 'mesero', 'mozo'], ['camarera', 'mesera', 'moza'], ['camareros', 'meseros', 'mozos'],
    ['enfadado', 'enojado'], ['enfadada', 'enojada'], ['enfadados', 'enojados'], ['enfadadas', 'enojadas'], ['enfadarse', 'enojarse'],
    ['bolígrafo', 'boli', 'pluma', 'lapicero'], ['autobús', 'bus'], ['frigorífico', 'nevera', 'refrigerador', 'heladera'],
    ['chaqueta', 'chamarra', 'campera'], ['jersey', 'suéter'], ['melocotón', 'durazno'], ['aparcar', 'estacionar', 'parquear'],
    ['conducir', 'manejar'], ['conduzco', 'manejo'], ['conduces', 'manejas'], ['conduce', 'maneja'],
    ['coger', 'tomar'], ['cojo', 'tomo'], ['coges', 'tomas'], ['coge', 'toma'], ['cogemos', 'tomamos'], ['cogen', 'toman'], ['cogí', 'tomé'], ['cogió', 'tomó'],
    ['bonito', 'lindo'], ['bonita', 'linda'], ['bonitos', 'lindos'], ['bonitas', 'lindas'],
    ['empezar', 'comenzar'], ['empiezo', 'comienzo'], ['empiezas', 'comienzas'], ['empieza', 'comienza'], ['empezamos', 'comenzamos'], ['empiezan', 'comienzan'], ['empecé', 'comencé'], ['empezó', 'comenzó'],
    ['ahora mismo', 'ahorita'], ['muy bien gracias', 'bien gracias']
  ];
  const PRONOUNS_ANY = new Set(['yo', 'tú', 'él', 'usted', 'ustedes', 'nosotros', 'nosotras', 'vosotros', 'vosotras', 'ellos', 'ellas', 'ella']);
  const PREPS = new Set(['a', 'de', 'con', 'para', 'por', 'sin', 'sobre', 'entre', 'hacia', 'hasta', 'según', 'segun', 'contra', 'en', 'ante', 'tras', 'que', 'como', 'excepto', 'salvo', 'incluso', 'conmigo']);
  const CLITIC = '(?:me|te|se|nos|os|lo|la|le|los|las|les)';
  const NUM = (() => { // Spanish number words 0–100 → digits
    const u = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'];
    const v = ['veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
    const t = { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa' };
    const list = [];
    u.forEach((w, i) => list.push([w, i]));
    v.forEach((w, i) => list.push([w, 21 + i]));
    list.push(['veintiún', 21]);
    Object.keys(t).forEach((k) => { list.push([t[k], +k]); for (let i = 1; i <= 9; i++) list.push([t[k] + ' y ' + u[i], +k + i]); });
    list.push(['cien', 100]);
    return list.sort((a, b) => b[0].length - a[0].length);
  })();
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rules = {};
  function buildRules(keep) {
    const f = (s) => SP.norm(s, keep);
    const phr = [];
    EQUIV_PHRASES.forEach((g, gi) => g.forEach((p) => phr.push([f(p), '§' + gi])));
    NUM.forEach(([w, n]) => phr.push([f(w), String(n)]));
    phr.sort((a, b) => b[0].length - a[0].length);
    return phr.map(([p, c]) => [new RegExp('(^| )' + esc(p) + '(?= |$)', 'g'), c]);
  }
  /* canonical form of an answer, used only to decide equivalence */
  /* a subject pronoun is optional only when the verb after it agrees with it: "nosotros es" ≠ "es" */
  const PERSON_OF = { 'yo': [0], 'tú': [1], 'él': [2], 'ella': [2], 'usted': [2], 'nosotros': [3], 'nosotras': [3], 'vosotros': [4], 'vosotras': [4], 'ellos': [5], 'ellas': [5], 'ustedes': [5] };
  const CLITIC_SET = new Set(['no', 'me', 'te', 'se', 'nos', 'os', 'lo', 'la', 'le', 'los', 'las', 'les']);
  function markDisagreeing(s, keep) {
    const acc = SP.norm(s, true).split(' '), out = SP.norm(s, keep).split(' ');
    const idx = SP.morph && SP.morph.buildIndex ? SP.morph.buildIndex() : null;
    if (!idx || acc.length !== out.length) return out.join(' ');
    acc.forEach((w, i) => {
      const per = PERSON_OF[w]; if (!per) return;
      let j = i + 1; while (j < acc.length && CLITIC_SET.has(acc[j])) j++;
      const forms = (idx[acc[j]] || []).filter((e) => e.type === 'verb' && e.p != null);
      if (forms.length && !forms.some((e) => per.includes(e.p))) out[i] += '#';
    });
    return out.join(' ');
  }
  SP.canon = function (s, keep) {
    let t = markDisagreeing(s, keep);
    const pf = / ?\bpor favor\b/.test(t); t = t.replace(/(^| )por favor(?= |$)/g, ' ').replace(/\s+/g, ' ').trim();
    // clitic position: "me puedes ayudar" = "puedes ayudarme", "lo estoy haciendo" = "estoy haciéndolo"
    const cre = new RegExp('(^| )(' + CLITIC + '(?: ' + CLITIC + ')?) (\\S+)( a| que| de)? (\\S+?(?:ar|er|ir|ír|ando|iendo|yendo))(?= |$)');
    t = t.replace(cre, (m, pre, cl, v, prep, inf) => {
      const suf = cl.replace(/ /g, '');
      const joined = SP.morph && SP.morph.attach && keep ? SP.morph.attach(inf, suf) : inf + suf;
      return pre + v + (prep || '') + ' ' + joined;
    });
    for (const [re, c] of (rules[keep ? 1 : 0] = rules[keep ? 1 : 0] || buildRules(keep))) t = t.replace(re, '$1' + c);
    // optional subject pronouns
    const tok = t.split(' ').filter(Boolean);
    const out = tok.filter((w, i) => {
      const prev = tok[i - 1];
      if (prev && PREPS.has(prev)) return true;
      if (keep) return !PRONOUNS_ANY.has(w);
      const ws = w; // accent-stripped mode: "tu" and "el" are ambiguous (possessive / article)
      if (ws === 'tu') return !(i === 0 || i === tok.length - 1);
      if (ws === 'el') return true;
      return !PRONOUNS_ANY.has(ws) && !['nosotros', 'nosotras', 'vosotros', 'vosotras'].includes(ws);
    });
    return out.join(' ') + (pf ? ' |pf' : '');
  };

  /* ---------------- storage ---------------- */
  const KEY = 'caminoB2.v1';
  const blank = () => ({
    created: SP.today(), settings: { voice: '', rate: 0.9, strictAccents: false, accentHints: true, spellHints: true, freeNav: false, dailyGoal: 60, dialect: 'es-ES' },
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
  /* any exercise may end with " ## explanation" (English), shown after answering: why the answer is right */
  SP.parseEx = (s) => {
    if (typeof s !== 'string') return s;
    const k = s.indexOf(' ## '); if (k < 0) return parseEx0(s);
    const e = parseEx0(s.slice(0, k)); if (e) e.why = s.slice(k + 4).trim(); return e;
  };
  const parseEx0 = (s) => {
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
    if (t === 'c') return { type: 'tr', q: 'Correct the mistake: «' + p[1].trim() + '»', answers: p.slice(2).map((x) => x.trim()), correct: true, wrong: p[1].replace(/^\([^)]*\)\s*|\s*\([^)]*\)\s*$/g, '').trim() };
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
  /* ---- gender-aware voices for dialogues ---- */
  const VOICE_F = /\b(female|mujer|helena|laura|elvira|sabina|dalia|elena|salom[eé]|paloma|ximena|triana|irene|abril|estrella|l[ií]a|beatriz|camila|catalina|larissa|renata|paola|yolanda|nuria|carla|valentina|m[oó]nica|paulina|lupe|conchita|penelope|luc[ií]a|esperanza|marisol|mar[ií]a|sof[ií]a|belkys|karla|lorena|marta|francisca|andrea|vera|sara|ana|isabella|tatiana|soledad|marina|google espa[nñ]ol)\b/i;
  const VOICE_M = /\b(male|hombre|pablo|[aá]lvaro|ra[uú]l|jorge|gonzalo|tom[aá]s|enrique|diego|juan|carlos|miguel|andr[eé]s|gerardo|liberto|emilio|sa[uú]l|alonso|arnau|dar[ií]o|el[ií]as|nil|teo|alex|mateo|lorenzo|cristian|federico|gabriel|manuel|mario|sebasti[aá]n|rodrigo|pedro|javier|francisco|luis|jos[eé]|antonio|alberto|cristobal|crist[oó]bal)\b/i;
  SP.voiceGender = (v) => { if (!v) return null; const n = v.name.replace(/microsoft|google|online|natural|desktop|\(.*?\)|-/gi, ' '); if (VOICE_M.test(n) && !/female/i.test(v.name)) return 'm'; if (VOICE_F.test(n) || /google/i.test(v.name)) return 'f'; return null; };
  /* voice for a gender ('m' | 'f'); variant picks a different voice for a second speaker of the same gender */
  SP.voiceFor = (gender, variant) => {
    const st = SP.state.settings; const vs = SP.voices;
    if (!vs.length) return { voice: null, pitch: (gender === 'm' ? 0.75 : gender === 'f' ? 1.15 : 1) * (variant ? (variant % 2 ? 1.08 : 0.93) : 1) };
    const pref = vs.filter((v) => v.lang.replace('_', '-').startsWith(st.dialect));
    const pool = pref.length ? pref : vs;
    const chosen = st.voice ? vs.find((x) => x.name === st.voice) : null;
    if (!gender) return { voice: chosen || pool[0], pitch: 1 };
    const order = (list) => (chosen && list.includes(chosen) ? [chosen].concat(list.filter((v) => v !== chosen)) : list);
    let match = order(pool.filter((v) => SP.voiceGender(v) === gender));
    if (!match.length) match = order(vs.filter((v) => SP.voiceGender(v) === gender)); // same gender in another Spanish dialect
    if (match.length) { const v = match[(variant || 0) % match.length]; return { voice: v, pitch: match.length > (variant || 0) ? 1 : (variant % 2 ? 1.08 : 0.94) }; }
    // no voice of that gender installed: shift the pitch of the available voice
    const base = chosen || pool[0]; const bg = SP.voiceGender(base);
    const pitch = gender === 'm' ? (bg === 'm' ? 1 : 0.72) : (bg === 'f' ? 1 : 1.2);
    return { voice: base, pitch: pitch * (variant ? (variant % 2 ? 1.06 : 0.95) : 1) };
  };
  /* who is speaking? 'm' | 'f' | null, from an explicit map, the label, or the speaker's own lines */
  const NAMES_F = new Set('sarah sara hanna hannah irene marta bea beatriz clara sofía sofia elena celia lena ana anna lucía lucia patricia marina alicia rosa carla begoña carmen inés ines natalia carolina paula laura claudia lola emma pilar nuria julia isabel teresa raquel cristina mónica monica silvia andrea eva elisa susana rocío rocio yolanda sonia mar maría maria luisa dolores mercedes pepa olga nerea alba noelia lidia daniela valentina camila gabriela adriana lorena verónica veronica victoria esther amparo rosario consuelo marisa marisol mari josefa juana catalina inmaculada concha montse montserrat aurora vanesa jessica jennifer kate mary jane susan lisa anne yuki mei'.split(' '));
  const NAMES_M = new Set('lucas javi javier raúl raul sven nico nicolás hugo adrián adrian daniel dani iván ivan marcos tomás tomas pedro julián julian sergio mateo rubén ruben nacho ignacio luis rafa rafael alberto antonio ramón ramon jorge óscar oscar oliver roberto tom diego carlos manuel josé jose juan miguel pablo álvaro alvaro andrés andres fernando francisco paco pepe enrique alejandro david jaime víctor victor gonzalo martín martin alfonso emilio felipe ricardo santiago samuel álex alex marco kenji ben james john peter george jack amir ahmed pierre'.split(' '));
  const ROLE_F = /^(doctora|profesora|maestra|presentadora|locutora|examinadora|entrevistadora|camarera|dependienta|vendedora|operadora|adivina|chica|niña|nina|abuela|madre|mamá|mama|hermana|hija|tía|tia|enfermera|jefa|directora|azafata|señora|senora|sra|srta|señorita|doña|dona)\b/i;
  const ROLE_M = /^(doctor|profesor|maestro|presentador|locutor|examinador|entrevistador|camarero|dependiente|vendedor|operador|chico|niño|nino|abuelo|padre|papá|papa|hermano|hijo|tío|tio|enfermero|jefe|director|policía|policia|joven|señor|senor|sr|don|caballero|inspector)\b/i;
  SP.speakerKey = (who) => String(who || '').replace(/\s*\(.*?\)\s*/g, '').trim();
  SP.speakerGender = (who, lines, explicit) => {
    const key = SP.speakerKey(who);
    if (explicit && explicit[key]) return explicit[key];
    const first = key.split(/\s+/)[0].replace(/\.$/, '').toLowerCase();
    if (NAMES_F.has(first)) return 'f'; if (NAMES_M.has(first)) return 'm';
    if (ROLE_F.test(key)) return 'f'; if (ROLE_M.test(key)) return 'm';
    const own = (lines || []).filter((l) => SP.speakerKey(l.who) === key).map((l) => l.es).join(' ');
    const intro = own.match(/\b(?:[Mm]e llamo|[Ss]oy)\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)/);
    if (intro) { const n = intro[1].toLowerCase(); if (NAMES_F.has(n)) return 'f'; if (NAMES_M.has(n)) return 'm'; }
    const adj = own.match(/\b(?:encantad|cansad|nervios|content|preocupad|enfadad|agotad|emocionad|segur|lista|listo)([ao])\b|\b(encantada|nerviosísima|contentísima|encantado|nerviosísimo)\b/i);
    if (adj) { const w = adj[0].toLowerCase(); return /a$|ísima$/.test(w) ? 'f' : 'm'; }
    return null;
  };
  /* genders for every speaker of a dialogue: unknown speakers get the gender that contrasts with the others */
  SP.dialogueVoices = (lines, explicit) => {
    const keys = [...new Set(lines.map((l) => SP.speakerKey(l.who)).filter(Boolean))];
    const g = {}; keys.forEach((k) => (g[k] = SP.speakerGender(k, lines, explicit)));
    keys.filter((k) => !g[k]).forEach((k) => { const f = keys.filter((x) => g[x] === 'f').length, m = keys.filter((x) => g[x] === 'm').length; g[k] = f > m ? 'm' : m > f ? 'f' : 'f'; });
    const seen = { m: 0, f: 0 }; const out = {};
    keys.forEach((k) => { out[k] = { gender: g[k], variant: seen[g[k]]++ }; });
    return out;
  };
  SP.speak = (text, opts) => new Promise((res) => {
    opts = opts || {};
    if (!synth) { res(); return; }
    const u = new SpeechSynthesisUtterance(String(text).replace(/[*_{}]/g, ''));
    u.lang = SP.state.settings.dialect || 'es-ES';
    let pitch = opts.pitch || 1;
    if (opts.gender) { const r = SP.voiceFor(opts.gender, opts.variant); if (r.voice) { u.voice = r.voice; u.lang = r.voice.lang; } pitch = r.pitch; }
    else { const v = SP.pickVoice(opts.alt); if (v) { u.voice = v; u.lang = v.lang; } }
    u.rate = (opts.rate || SP.state.settings.rate || 0.9) * (opts.slow ? 0.7 : 1);
    u.pitch = pitch;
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
      clean.split(/\s*\/\s*|,\s*/).forEach((k) => { k = k.trim().replace(/^(el|la|los|las|un|una)\s+/, ''); if (k.length > 2 && !lex[k]) lex[k] = en; });
      const m = clean.match(/^(\S+)o\/a$/); if (m && !lex[m[1] + 'a']) lex[m[1] + 'a'] = en;
    };
    Object.values(SP.units).forEach((u) => {
      SP.vocabList(u).forEach((v) => add(v.es, v.en));
      if (u.reading && u.reading.gloss) SP.parseVocab(u.reading.gloss).flatMap((g) => g.items).forEach((v) => add(v.es, v.en));
    });
    if (SP.extraLexicon) SP.parseVocab(SP.extraLexicon).flatMap((g) => g.items).forEach((v) => add(v.es, v.en));
    SP.lexicon = lex;
  };
  /* lookup also understands forms built on a dictionary word: pronouns attached to a verb (dímelo, ayudarme,
     estudiándolo), -mente adverbs (realmente), -ísimo superlatives (riquísima) and plurals (estuches) */
  const noAcc = (x) => x.normalize('NFD').replace(/[́̀]/g, '').normalize('NFC');
  let LEXKEY = null; // accent-free key -> lexicon key
  const byKey = (k) => { if (!LEXKEY) { LEXKEY = {}; Object.keys(SP.lexicon).forEach((x) => { const y = noAcc(x); if (!(y in LEXKEY)) LEXKEY[y] = x; }); } return LEXKEY[noAcc(k)]; };
  SP.lookup = (word) => {
    if (!SP.lexicon) SP.buildLexicon();
    const w = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');
    if (!w) return null;
    const r = lookupBase(w); if (r) return r;
    if (/(ar|er|ir|ír)$/.test(w)) { const r2 = lookupBase(w + 'se'); if (r2) return r2; } // "duchar" → ducharse
    const L = SP.lexicon;
    // verb + attached pronouns: "dímelo" → di + me + lo, "llamarte" → llamar + te
    let rest = w, cl = [];
    for (let n = 0; n < 3; n++) {
      const m = rest.match(/^(.{2,}?)(me|te|se|nos|os|lo|la|le|los|las|les)$/); if (!m) break;
      rest = m[1]; cl.unshift(m[2]);
      const base = noAcc(rest), b = lookupBase(base) || lookupBase(rest) || (/(ar|er|ir)$/.test(base) ? lookupBase(base + 'se') : null);
      if (b && (/(ar|er|ir|ír|ando|iendo|yendo)$/.test(base) || (b.form || '').match(/Imperativo|imperative/i) || n > 0 || /[aein]$/.test(base)))
        return { w: b.w, en: b.en, form: (b.form ? b.form + ' ' : '') + '+ ' + cl.join(' + ') };
    }
    // -mente adverbs: "realmente", "fácilmente", "sinceramente"
    if (/.{3}mente$/.test(w)) { const b = lookupBase(w.slice(0, -5)) || lookupBase(w.slice(0, -6) + 'o'); if (b) return { w: b.w, en: b.en, form: 'adverb (-ly)' }; }
    // -ísimo: "riquísima" → rico, "facilísimo" → fácil, "larguísimo" → largo
    const s2 = noAcc(w).match(/^(.{2,}?)isim(o|a|os|as)$/);
    if (s2) {
      const st = s2[1];
      for (const c of [st + 'o', st + 'e', st, st.replace(/qu$/, 'c') + 'o', st.replace(/gu$/, 'g') + 'o', st.replace(/c$/, 'z'), st.replace(/qu$/, 'c') + 'a']) {
        const k = L[c] ? c : byKey(c); if (k && L[k]) return { w: k, en: L[k], form: 'very (-ísimo)' };
        const b = lookupBase(c); if (b) return { w: b.w, en: b.en, form: 'very (-ísimo)' };
      }
    }
    // plurals of words written with their accent dropped or added: "estuches" → estuche, "jóvenes" → joven, "canciones" → canción
    const pl = w.match(/^(.+?)(es|s)$/);
    if (pl) for (const c of [pl[1], w.slice(0, -1)]) { const k = byKey(c); if (k) return { w: k, en: L[k], form: 'plural' }; }
    return null;
  };
  function lookupBase(w) {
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
