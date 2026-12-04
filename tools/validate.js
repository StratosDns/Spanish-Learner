/* Content validator: node tools/validate.js
   Loads every unit in data/manifest.js and reports structural problems. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {}, console, document: { addEventListener() { } }, localStorage: { getItem() { return null; }, setItem() { } }, setInterval() { }, addEventListener() { } };
ctx.window = ctx; ctx.SP = ctx.window.SP = {};
vm.createContext(ctx);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
// minimal core needed: parsers
run('js/core.js');
run('data/syllabus.js'); run('data/manifest.js');
let errors = 0, warns = 0, totals = { vocab: 0, ex: 0, words: 0, units: 0 };
const err = (u, m) => { errors++; console.log('ERROR', u, m); };
const warn = (u, m) => { warns++; console.log('warn ', u, m); };
for (const f of ctx.SP.manifest) {
  try { run('data/' + f + '.js'); } catch (e) { err(f, 'syntax: ' + e.message); }
}
const SP = ctx.SP;
for (const [id, u] of Object.entries(SP.units)) {
  totals.units++;
  const m = id.match(/^(a1|a2|b1|b2)u(\d\d)$/); if (!m) err(id, 'bad id');
  if (!u.title || !u.goals || !u.vocab || !u.grammar || !u.reading || !u.listening || !u.production) err(id, 'missing a section');
  const vl = SP.vocabList(u); totals.vocab += vl.length;
  const seen = new Set(); vl.forEach((v) => { if (seen.has(v.es)) warn(id, 'duplicate vocab: ' + v.es); seen.add(v.es); });
  if (vl.length < 35) warn(id, 'only ' + vl.length + ' vocab items');
  const allEx = [].concat(...(u.grammar || []).map((g) => g.ex || []), (u.reading && u.reading.q) || [], (u.listening && u.listening.q) || []);
  totals.ex += allEx.length;
  allEx.forEach((s) => {
    let p; try { p = SP.parseEx(s); } catch (e) { err(id, 'unparsable: ' + s); return; }
    if (p.type === 'mc' && !p.options.includes(p.answer)) err(id, 'mc answer missing: ' + s);
    if (p.type === 'mc' && p.options.length < 2) err(id, 'mc <2 options: ' + s);
    if (p.type === 'mc' && !p.fixed && !s.includes('|*')) err(id, 'mc without * marker: ' + s);
    if (p.type === 'fill' && !p.blanks.length) err(id, 'fill without blank: ' + s);
    if (p.type === 'fill') p.blanks.forEach((b) => b.forEach((a) => { if (!SP.norm(a)) err(id, 'blank normalises to empty: ' + s); }));
    if (/\}\/\{/.test(s)) err(id, 'use {a/b} not {a}/{b}: ' + s);
    if (p.type === 'tr' && !p.answers.length) err(id, 'translate without answer: ' + s);
    if (!['m', 'f', 't', 'o', 'tf', 'c'].includes(s.split('|')[0])) err(id, 'unknown prefix: ' + s);
  });
  (u.grammar || []).forEach((g, i) => { if ((g.ex || []).length < 12) warn(id, 'grammar ' + i + ' has only ' + (g.ex || []).length + ' exercises'); if (!g.explain) err(id, 'grammar ' + i + ' no explanation'); });
  const words = (u.reading.text || '').split(/\s+/).length; totals.words += words;
  if ((u.reading.q || []).length < 6) warn(id, 'few reading questions');
  const lines = SP.parseLines(u.listening.script); if (lines.length < 8) warn(id, 'short listening');
  lines.forEach((l) => { if (!l.es) err(id, 'empty listening line'); });
  console.log('ok   ', id, '| vocab', vl.length, '| grammar', u.grammar.length, '| ex', allEx.length, '| reading words', words, '| listening lines', lines.length);
}
console.log('\n' + totals.units + ' units, ' + totals.vocab + ' words, ' + totals.ex + ' exercises, ' + totals.words + ' reading words. Errors: ' + errors + ', warnings: ' + warns);
process.exit(errors ? 1 : 0);
