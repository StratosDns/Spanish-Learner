/* Camino al B2 — Spanish spelling suggestions.
   The word list is built (once, on first use) from everything Spanish in the course: vocabulary,
   readings, listening scripts, model texts, exercise answers, the extra dictionary and every
   form the conjugator knows (all tenses, plurals, feminine adjectives). Words seen more often in
   the course rank higher. Suggestions use an edit distance tuned to typical learner mistakes:
   b/v, c/z/s, g/j, y/ll, a silent h and single/double letters cost less than other changes. */
(function () {
  'use strict';
  const S = SP.spell = {};
  const WORD = /[a-záéíóúüñ]+/g;
  const strip = (w) => SP.stripAccents(w).replace(/ñ/g, 'n');
  let FREQ = null, BYKEY = null, LIST = null, SORTED = null, PAIRS = null;

  // short words learners use all the time, in case a unit never happens to use one
  const BASE = 'a al ante bajo con contra de del desde durante en entre hacia hasta mediante para por según sin sobre tras y e o u ni que qué pero sino aunque porque como cómo cuando cuándo donde dónde quien quién cual cuál cuanto cuánto si sí no ya muy más menos tan tanto también tampoco nunca siempre aquí allí ahí ahora hoy ayer mañana bien mal mucho poco nada algo alguien nadie todo todos el la los las lo un una unos unas mi mis tu tus su sus nuestro nuestra nuestros nuestras vuestro vuestra vuestros vuestras me te se nos os le les yo tú él ella usted nosotros nosotras vosotros vosotras ellos ellas ustedes este esta esto estos estas ese esa eso esos esas aquel aquella aquello aquellos aquellas otro otra otros otras mismo misma';

  function exSpanish(raw) { // the Spanish parts of an exercise string (never the wrong sentence of a correction)
    const p = String(raw).replace(/ ## .*$/, '').replace(/\([^)]*\)/g, ' ').split('|'), t = p[0]; /* (notes) are English */
    const extra = []; // blanks can sit inside a word ("explicár{selo}"): fill in the first answer, keep the others apart
    const unbrace = (s) => s.replace(/\{([^}]*)\}/g, (m, x) => { const alts = x.split('/'); extra.push(...alts.slice(1)); return alts[0]; }) + ' . ' + extra.join(' . ');
    if (t === 'f' || t === 'o' || t === 'tf') return unbrace(p[1] || '');
    if (t === 't' || t === 'c') return p.slice(2).join(' ');
    return '';
  }

  function build() {
    FREQ = new Map(); PAIRS = new Map();
    const add = (txt, w) => {
      String(txt || '').toLowerCase().split(/[^a-záéíóúüñ ]+/).forEach((chunk) => { // word pairs that really occur, for "porfavor" → "por favor"
        const ws = chunk.match(WORD) || []; for (let i = 1; i < ws.length; i++) PAIRS.set(strip(ws[i - 1] + ws[i]) + '|' + ws[i - 1].length, ws[i - 1] + ' ' + ws[i]);
      });
      (String(txt || '').toLowerCase().match(WORD) || []).forEach((x) => FREQ.set(x, (FREQ.get(x) || 0) + (w || 1)));
    };
    Object.values(SP.units || {}).forEach((u) => {
      SP.vocabList(u).forEach((v) => add(v.es.replace(/\([^)]*\)/g, ' '), 3));
      if (u.reading) {
        add(u.reading.text);
        if (u.reading.gloss) SP.parseVocab(u.reading.gloss).forEach((g) => g.items.forEach((v) => add(v.es, 2)));
        (u.reading.q || []).forEach((q) => add(exSpanish(q)));
      }
      if (u.listening) { SP.parseLines(u.listening.script).forEach((l) => add(l.es)); (u.listening.q || []).forEach((q) => add(exSpanish(q))); }
      if (u.production) add(u.production.model);
      (u.grammar || []).forEach((g) => (g.ex || []).forEach((x) => add(exSpanish(x))));
    });
    if (SP.extraLexicon) SP.parseVocab(SP.extraLexicon).forEach((g) => g.items.forEach((v) => add(v.es.replace(/\([^)]*\)/g, ' '), 1)));
    add(BASE, 5);
    if (SP.morph && SP.morph.buildIndex) Object.keys(SP.morph.buildIndex()).forEach((k) => (k.match(WORD) || []).forEach((x) => { if (!FREQ.has(x)) FREQ.set(x, 0.3); }));
    BYKEY = new Map(); LIST = [];
    FREQ.forEach((f, w) => { const k = strip(w); if (!BYKEY.has(k)) BYKEY.set(k, []); BYKEY.get(k).push(w); });
    BYKEY.forEach((ws, k) => LIST.push(k));
    SORTED = LIST.slice().sort();
  }
  const ready = () => { if (!FREQ) build(); };

  const CLITICS = /^(.{2,}?)((?:me|te|se|nos|os|lo|la|le|los|las|les){1,2})$/;
  /* is this a word we know? (also: verb + attached pronouns, -ito/-ísimo, numbers) */
  S.known = (word) => {
    ready(); const w = String(word).toLowerCase();
    if (FREQ.has(w)) return true;
    if (SP.lookup && SP.lookup(w)) return true; // a form of a dictionary word: estuches, dímelo, realmente…
    const m = w.match(CLITICS); if (m && BYKEY.has(strip(m[1])) && /[rd]$|ndo$|[aeiáéí]$/.test(strip(m[1]))) return true;
    const k = strip(w);
    const d = k.match(/^(.{2,}?)(it|ill|ísim|isim)(o|a|os|as)$/); if (d && [d[1] + 'o', d[1] + 'a', d[1] + 'e', d[1], d[1].replace(/qu$/, 'c').replace(/gu$/, 'g') + 'o'].some((x) => BYKEY.has(x))) return true;
    return false;
  };

  // learner-typical substitutions cost less (compared without accents)
  const CHEAP = {};
  [['b', 'v', 0.4], ['s', 'z', 0.5], ['c', 'z', 0.5], ['c', 's', 0.6], ['g', 'j', 0.5], ['y', 'i', 0.6], ['c', 'k', 0.5], ['q', 'k', 0.5], ['y', 'l', 0.5], ['m', 'n', 0.8]].forEach(([a, b, c]) => { CHEAP[a + b] = c; CHEAP[b + a] = c; });
  function dist(a, b, max) { // weighted Damerau–Levenshtein with an early stop
    const n = a.length, m = b.length;
    if (Math.abs(n - m) > max + 0.5) return Infinity;
    const gap = (s, i) => (s[i] === 'h' ? 0.5 : (s[i - 1] === s[i] || s[i + 1] === s[i]) ? 0.5 : 1); // a silent h or one of a double letter is cheap to add or drop
    let prev2 = null, prev = new Array(m + 1), row;
    prev[0] = 0; for (let j = 1; j <= m; j++) prev[j] = prev[j - 1] + gap(b, j - 1);
    for (let i = 1; i <= n; i++) {
      row = new Array(m + 1); row[0] = prev[0] + gap(a, i - 1); let best = row[0];
      for (let j = 1; j <= m; j++) {
        const ca = a[i - 1], cb = b[j - 1];
        const sub = ca === cb ? 0 : (CHEAP[ca + cb] || 1);
        let v = Math.min(prev[j - 1] + sub, prev[j] + gap(a, i - 1), row[j - 1] + gap(b, j - 1));
        if (prev2 && i > 1 && j > 1 && ca === b[j - 2] && a[i - 2] === cb) v = Math.min(v, prev2[j - 2] + 0.7);
        row[j] = v; if (v < best) best = v;
      }
      if (best > max) return Infinity;
      prev2 = prev; prev = row;
    }
    return prev[m];
  }

  /* up to `n` corrections for a word that is not in the list ([] if it is fine or nothing is close) */
  S.suggest = (word, n) => {
    ready(); n = n || 3;
    const raw = String(word), w = raw.toLowerCase();
    if (w.length < 3 || !/^[a-záéíóúüñ]+$/.test(w) || S.known(w)) return [];
    const k = strip(w);
    const rank = (x) => -(FREQ.get(x) || 0);
    // only the accent (or ñ) is wrong: "cancion" → "canción", "ano" → "año"
    if (BYKEY.has(k)) return BYKEY.get(k).slice().sort((a, b) => rank(a) - rank(b)).slice(0, n).map((x) => match(raw, x));
    const max = k.length <= 4 ? 1.2 : k.length <= 7 ? 1.5 : 2;
    const found = [];
    for (const c of LIST) {
      if (Math.abs(c.length - k.length) > 2 || c[0] !== k[0] && !(c[0] === 'h' || k[0] === 'h' || CHEAP[c[0] + k[0]] || k.length > 5)) continue;
      const d = dist(k, c, max); if (d <= max) BYKEY.get(c).forEach((x) => found.push([x, d]));
    }
    // two words run together: "porfavor" → "por favor"
    for (let i = 1; i < w.length; i++) { const pr = PAIRS.get(k + '|' + i); if (pr) found.push([pr, i < 2 || w.length - i < 2 ? 1.05 : 0.85]); }
    const score = (f) => f[1] - 0.12 * Math.log10(1 + (FREQ.get(f[0]) || 2)); // closer first, then the more common word
    found.sort((a, b) => score(a) - score(b));
    return found.slice(0, n).map((f) => match(raw, f[0]));
  };
  const match = (orig, s) => (orig[0] !== orig[0].toLowerCase() ? (orig === orig.toUpperCase() && orig.length > 1 ? s.toUpperCase() : s[0].toUpperCase() + s.slice(1)) : s);
  /* could the word still be growing into a known one? ("paragua" → "paraguas") */
  S.isPrefix = (word) => {
    ready(); const k = strip(String(word).toLowerCase());
    let lo = 0, hi = SORTED.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (SORTED[mid] < k) lo = mid + 1; else hi = mid; }
    return lo < SORTED.length && SORTED[lo].startsWith(k) && SORTED[lo].length > k.length || (lo + 1 < SORTED.length && SORTED[lo] === k && SORTED[lo + 1].startsWith(k));
  };
  S.rebuild = () => { FREQ = null; };
})();
