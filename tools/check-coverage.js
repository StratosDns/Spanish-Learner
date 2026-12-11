/* Every Spanish word used in the course must be findable in the dictionary (SP.lookup: unit vocabulary,
   reading glossaries, data/dictionary.js, data/syllabus.js core words, or one of their forms).
   Prints the words that are not, with how often and where they appear.
   node tools/check-coverage.js          list missing words (exit 1 if any)
   node tools/check-coverage.js --json   machine-readable list */
const fs = require('fs'), vm = require('vm'), path = require('path'); const root = path.join(__dirname, '..');
const ctx = { console, document: { addEventListener() {} }, localStorage: { getItem() { return null; }, setItem() {} }, setInterval() {}, setTimeout, clearTimeout, addEventListener() {} };
ctx.window = ctx; vm.createContext(ctx);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
['js/core.js', 'js/morph.js', 'data/syllabus.js', 'data/dictionary.js', 'data/manifest.js'].forEach(run);
ctx.SP.manifest.forEach((m) => run('data/' + m + '.js'));
const SP = ctx.SP;
// names, places, brands and other words that are not dictionary material
const SKIP = new Set(fs.readFileSync(path.join(root, 'tools', 'coverage-skip.txt'), 'utf8').split(/\s+/).filter((w) => w && !w.startsWith('#')).map((w) => w.toLowerCase()));
const WORD = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g;
const seen = new Map(); // word -> {n, lower, where}
const add = (txt, where) => {
  const s = String(txt || '');
  for (const m of s.matchAll(WORD)) {
    const raw = m[0], w = raw.toLowerCase(); if (w.length < 2) continue;
    const e = seen.get(w) || { n: 0, lower: false, where: new Set(), ctx: '' };
    e.n++; if (raw[0] === raw[0].toLowerCase()) e.lower = true; if (e.where.size < 4) e.where.add(where);
    if (!e.ctx) { const i = m.index; e.ctx = s.slice(Math.max(0, i - 30), i + raw.length + 30).replace(/\s+/g, ' '); }
    seen.set(w, e);
  }
};
const exSpanish = (raw) => { const p = String(raw).replace(/ ## .*$/, '').replace(/\([^)]*\)/g, ' ').split('|'), t = p[0]; /* (notes) are English */ const ub = (x) => x.replace(/\{([^}]*)\}/g, (q, y) => y.split('/').join(' ')).replace(/\{|\}/g, '');
  if (t === 'f') return ub(p[1] || '').replace(/\{([^}]*)\}/g, '$1'); if (t === 'o' || t === 'tf') return p[1]; if (t === 't' || t === 'c') return p.slice(2).join(' '); return ''; };
Object.values(SP.units).forEach((u) => {
  const id = u.id;
  if (u.reading) { add(u.reading.text, id + ' reading'); (u.reading.q || []).forEach((q) => add(exSpanish(q), id + ' reading')); }
  if (u.listening) { SP.parseLines(u.listening.script).forEach((l) => add(l.es, id + ' listening')); (u.listening.q || []).forEach((q) => add(exSpanish(q), id + ' listening')); }
  if (u.production) add(u.production.model, id + ' model text');
  (u.grammar || []).forEach((g, gi) => (g.ex || []).forEach((x) => add(exSpanish(x), id + ' grammar ' + (gi + 1))));
  // example sentences in the explanations: ">> Spanish | English"
  (u.grammar || []).forEach((g, gi) => String(g.explain || '').split('\n').forEach((l) => { const m = l.match(/^>>\s*([^|]+)/); if (m) add(m[1].replace(/\([^)]*\)/g, ' ').replace(/\*\*|\*/g, ''), id + ' grammar ' + (gi + 1) + ' example'); }));
});
// a blank inside a word ("explicár{selo}") is filled in as one word
const missing = [];
for (const [w, e] of seen) {
  if (!e.lower || SKIP.has(w)) continue; // only ever capitalised: a name
  if (SP.lookup(w)) continue;
  missing.push({ w, n: e.n, where: [...e.where], ctx: e.ctx });
}
missing.sort((a, b) => b.n - a.n || a.w.localeCompare(b.w, 'es'));
if (process.argv.includes('--json')) { console.log(JSON.stringify(missing, null, 1)); process.exit(0); }
missing.forEach((m) => console.log(m.w.padEnd(18), String(m.n).padStart(3), ' ', m.where.join(', '), ' | ', m.ctx));
console.log('\n' + seen.size + ' different words in the course text, ' + missing.length + ' not in the dictionary');
process.exit(missing.length ? 1 : 0);
