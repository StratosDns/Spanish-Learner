/* Camino al B2 — spaced repetition, progress logic, test generators */
(function () {
  'use strict';
  const SP = window.SP;
  SP.LEVELS = ['A1', 'A2', 'B1', 'B2'];

  /* ---------------- syllabus helpers ---------------- */
  SP.levelUnits = (L) => (SP.syllabus[L].units || []).map((s, i) => ({ id: L.toLowerCase() + 'u' + String(i + 1).padStart(2, '0'), n: i + 1, level: L, meta: s, data: SP.units[L.toLowerCase() + 'u' + String(i + 1).padStart(2, '0')] }));
  SP.allUnits = () => SP.LEVELS.flatMap(SP.levelUnits);
  SP.unitSections = (u) => {
    const s = [{ key: 'overview', label: 'Overview', icon: '🧭' }, { key: 'vocab', label: 'Vocabulary', icon: '📚' }];
    (u.grammar || []).forEach((g, i) => s.push({ key: 'grammar' + i, label: 'Grammar ' + (i + 1), icon: '🧩', title: g.title }));
    if (u.reading) s.push({ key: 'reading', label: 'Reading', icon: '📖' });
    if (u.listening) s.push({ key: 'listening', label: 'Listening', icon: '🎧' });
    if (u.production) s.push({ key: 'production', label: 'Write & Speak', icon: '✍️' });
    s.push({ key: 'test', label: 'Unit test', icon: '🏁' });
    return s;
  };
  SP.secDone = (uid, key) => key === 'overview' ? !!(SP.state.sections[uid + ':overview']) : key === 'test' ? !!(SP.state.tests[uid] && SP.state.tests[uid].passed) : !!(SP.state.sections[uid + ':' + key] && SP.state.sections[uid + ':' + key].done);
  SP.markSection = (uid, key, score, done) => {
    const k = uid + ':' + key; const prev = SP.state.sections[k] || {};
    SP.state.sections[k] = { best: Math.max(prev.best || 0, score || 0), done: prev.done || !!done, date: SP.today() }; SP.save();
  };
  SP.unitProgress = (uid) => {
    const u = SP.units[uid]; if (!u) return 0;
    const secs = SP.unitSections(u).filter((s) => s.key !== 'overview');
    return Math.round(secs.filter((s) => SP.secDone(uid, s.key)).length / secs.length * 100);
  };
  SP.unitPassed = (uid) => !!(SP.state.tests[uid] && SP.state.tests[uid].passed);
  SP.examPassed = (L) => !!(SP.state.tests['exam-' + L] && SP.state.tests['exam-' + L].passed);
  SP.levelUnlocked = (L) => {
    const i = SP.LEVELS.indexOf(L); if (i <= 0 || SP.state.settings.freeNav) return true;
    const pl = SP.state.placement; if (pl && SP.LEVELS.indexOf(pl) >= i) return true;
    return SP.examPassed(SP.LEVELS[i - 1]);
  };
  SP.unitUnlocked = (uid) => {
    if (SP.state.settings.freeNav) return true;
    const all = SP.allUnits(); const i = all.findIndex((x) => x.id === uid); const me = all[i];
    if (!SP.levelUnlocked(me.level)) return false;
    if (me.n === 1) return true;
    return SP.unitPassed(all[i - 1].id);
  };
  SP.examUnlocked = (L) => SP.state.settings.freeNav || SP.levelUnits(L).every((u) => SP.unitPassed(u.id));
  /* the next thing to study */
  SP.nextStep = () => {
    for (const u of SP.allUnits()) {
      if (!u.data) return { unit: u, missing: true };
      if (!SP.unitUnlocked(u.id)) continue;
      if (SP.unitPassed(u.id)) continue;
      const sec = SP.unitSections(u.data).find((s) => !SP.secDone(u.id, s.key));
      return { unit: u, section: sec };
    }
    for (const L of SP.LEVELS) if (!SP.examPassed(L)) return { exam: L };
    return { finished: true };
  };
  SP.currentLevel = () => { for (const L of SP.LEVELS) if (!SP.examPassed(L)) return L; return 'B2'; };

  /* ---------------- SRS (SM-2 variant) ---------------- */
  SP.cardId = (uid, es) => uid + '::' + es;
  SP.addCards = (u) => {
    let n = 0; const today = SP.dayNum(SP.today());
    SP.vocabList(u).forEach((v) => { const id = SP.cardId(u.id, v.es); if (!SP.state.srs[id]) { SP.state.srs[id] = { u: u.id, es: v.es, en: v.en, due: today, ivl: 0, ease: 2.5, reps: 0, lapses: 0 }; n++; } });
    SP.save(); return n;
  };
  SP.unitInDeck = (u) => SP.vocabList(u).every((v) => SP.state.srs[SP.cardId(u.id, v.es)]);
  SP.dueCards = () => { const t = SP.dayNum(SP.today()); return Object.entries(SP.state.srs).filter(([, c]) => c.due <= t).map(([id, c]) => Object.assign({ id }, c)); };
  SP.grade = (id, g) => { // g: 0 again,1 hard,2 good,3 easy
    const c = SP.state.srs[id]; if (!c) return; const t = SP.dayNum(SP.today());
    if (g === 0) { c.reps = 0; c.lapses++; c.ivl = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = t; }
    else {
      if (g === 1) { c.ivl = Math.max(1, Math.round((c.ivl || 1) * 1.2)); c.ease = Math.max(1.3, c.ease - 0.15); }
      else if (g === 2) c.ivl = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.ivl * c.ease);
      else { c.ivl = c.reps === 0 ? 4 : Math.round(c.ivl * c.ease * 1.3); c.ease += 0.15; }
      c.reps++; c.due = t + c.ivl;
    }
    c.last = SP.today(); SP.save();
  };
  SP.deckStats = () => { const cs = Object.values(SP.state.srs); return { total: cs.length, mature: cs.filter((c) => c.ivl >= 21).length, young: cs.filter((c) => c.ivl > 0 && c.ivl < 21).length, due: SP.dueCards().length }; };

  /* ---------------- answer variants for vocab ---------------- */
  SP.esVariants = (es) => {
    const v = new Set(); const base = es.replace(/\s*\(.*?\)\s*/g, ' ').trim();
    [es, base].forEach((x) => { v.add(x); x.split(/\s*\/\s*/).filter((y) => y.length > 2).forEach((y) => { v.add(y); v.add(y.replace(/^(el|la|los|las|un|una)\s+/i, '')); }); });
    // "-o/-a" endings like "alto/a"
    const m = es.match(/^(\S+?)([oe])\/a$/); if (m) { v.add(m[1] + m[2]); v.add(m[1] + 'a'); }
    // masculine and feminine of any gendered word: "el/la jefe/a", "trabajador/a", "ponerse nervioso/a", "demasiados/as"
    const unAcc = (w) => w.replace(/([áéíóú])([ns])$/, (x, c, k) => SP.stripAccents(c) + k);
    const gen = (fem) => base.split(/\s+/).map((t) => {
      let g;
      if ((g = t.match(/^(el|los|un|unos)\/(la|las|una|unas)$/i))) return fem ? g[2] : g[1];
      if ((g = t.match(/^(\S+?)os\/as$/))) return g[1] + (fem ? 'as' : 'os');
      if ((g = t.match(/^(\S+?)([oe])\/a$/))) return g[1] + (fem ? 'a' : g[2]);
      if ((g = t.match(/^(\S+?[^aeiouáéíóú\/])\/a$/))) return fem ? unAcc(g[1]) + 'a' : g[1];
      return t;
    }).join(' ');
    if (/\S\/(a|as|la|las|una|unas)\b/.test(base)) [gen(false), gen(true)].forEach((x) => { v.add(x); v.add(x.replace(/^(el|la|los|las|un|una)\s+/i, '')); });
    return Array.from(v).filter(Boolean);
  };
  SP.cleanEs = (es) => es.replace(/\s*\/\s*a\b/, '');

  /* ---------------- generators ---------------- */
  /* Two vocab items "mean the same" if any of their English senses match (after synonyms),
     or their Spanish forms match. Used so a distractor can never be another correct answer. */
  const EN_SYN = [['bye', 'goodbye', 'bye-bye', 'see you', 'see you later', 'cheers'], ['hi', 'hello', 'hey'], ['thanks', 'thank you', 'thank you very much', 'many thanks', 'thanks a lot', 'thanks very much'],
    ['ok', 'okay', 'all right', 'alright', 'fine'], ['mum', 'mom', 'mother', 'mummy', 'mommy'], ['dad', 'father', 'daddy'], ['kid', 'child'], ['kids', 'children'],
    ['flat', 'apartment'], ['lift', 'elevator'], ['film', 'movie'], ['holiday', 'holidays', 'vacation'], ['shop', 'store'], ['autumn', 'fall'], ['sweets', 'candy'],
    ['bathroom', 'toilet', 'restroom', 'loo'], ['nice', 'pleasant', 'friendly'], ['big', 'large'], ['small', 'little'], ['pretty', 'beautiful', 'lovely'], ['quick', 'fast'],
    ['sorry', 'excuse me', 'pardon'], ['please', 'if you please'], ['yes', 'yeah'], ['good night', 'goodnight']];
  const SYN = new Map(); EN_SYN.forEach((g) => g.forEach((w) => SYN.set(w, g[0])));
  const senses = (en) => String(en || '').toLowerCase().replace(/\([^)]*\)/g, ' ').split(/[,;\/]| or /)
    .map((x) => x.replace(/[!?.¡¿"“”'’]/g, '').replace(/^\s*(to|a|an|the)\s+/, '').replace(/\s+/g, ' ').trim()).filter(Boolean).map((x) => SYN.get(x) || x);
  SP.sameMeaning = (a, b) => {
    if (SP.norm(a.es) === SP.norm(b.es)) return true;
    const sa = new Set(senses(a.en)); return senses(b.en).some((x) => sa.has(x));
  };
  const vocabPool = (units) => units.flatMap((u) => SP.vocabList(u).map((v) => Object.assign({ uid: u.id }, v)));
  SP.vocabItems = (units, n, kinds) => {
    const pool = vocabPool(units); if (!pool.length) return [];
    kinds = kinds || ['es-en', 'en-es', 'audio', 'type'];
    return SP.sample(pool, Math.min(n, pool.length)).map((v, i) => {
      const k = kinds[i % kinds.length];
      const others = []; for (const x of SP.shuffle(pool)) { if (others.length === 3) break; if (!SP.sameMeaning(x, v) && !others.some((o) => SP.sameMeaning(o, x))) others.push(x); }
      if (k === 'es-en') return { type: 'mc', q: 'What does **' + v.es + '** mean?', options: [v.en, ...others.map((o) => o.en)], answer: v.en };
      if (k === 'en-es') return { type: 'mc', q: 'How do you say **' + v.en + '** in Spanish?', options: [v.es, ...others.map((o) => o.es)], answer: v.es };
      if (k === 'audio') return { type: 'mc', q: 'What did you hear?', audio: SP.cleanEs(v.es), options: [v.en, ...others.map((o) => o.en)], answer: v.en };
      return { type: 'tr', q: '**' + v.en + '**' + (v.note ? ' *(' + v.note + ')*' : ''), answers: SP.esVariants(v.es) };
    });
  };
  SP.grammarItems = (units, n) => SP.sample(units.flatMap((u) => (u.grammar || []).flatMap((g) => g.ex || [])), n);
  SP.readingItems = (units, n) => SP.sample(units.filter((u) => u.reading).flatMap((u) => (u.reading.q || []).map((q) => {
    const p = SP.parseEx(q); p.q = '*(' + u.reading.title + ')* ' + p.q; return p;
  })), n);
  SP.dictationItems = (units, n) => {
    const lines = units.filter((u) => u.listening).flatMap((u) => SP.parseLines(u.listening.script).flatMap((l) => l.es.match(/[^.!?]+[.!?]*/g) || []).map((x) => x.trim())).filter((s) => { const w = s.split(' ').length; return w >= 3 && w <= 12; });
    return SP.sample(lines, n).map((s) => ({ type: 'dict', audio: s, answers: [s] }));
  };
  // Tests only ask what the learner can answer from the question itself: no comprehension questions
  // about a reading or a dialogue they cannot see or replay here (those stay in their own sections).
  SP.unitTest = (u) => [].concat(
    SP.vocabItems([u], 10),
    SP.grammarItems([u], 13),
    SP.dictationItems([u], 2)
  );
  SP.listeningQs = (u, n) => SP.sample((u.listening.q || []).map((q) => { const p = SP.parseEx(q); p.q = '*(' + u.listening.title + ')* ' + p.q; return p; }), n);
  SP.levelExam = (L) => {
    const us = SP.levelUnits(L).map((x) => x.data).filter(Boolean);
    return SP.shuffle([].concat(SP.vocabItems(us, 15), SP.grammarItems(us, 29))).concat(SP.dictationItems(us, 6));
  };
  SP.placementTest = (L) => { const us = SP.levelUnits(L).map((x) => x.data).filter(Boolean); return SP.shuffle([].concat(SP.vocabItems(us, 5, ['es-en', 'en-es']), SP.grammarItems(us, 10))); };

  /* ---------------- streak ---------------- */
  SP.streak = () => {
    const days = new Set(Object.keys(SP.state.time).filter((d) => SP.state.time[d] >= 300));
    let n = 0; let d = new Date(); if (!days.has(SP.today())) d.setDate(d.getDate() - 1);
    for (; ;) { const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (days.has(iso)) { n++; d.setDate(d.getDate() - 1); } else break; }
    return n;
  };
  SP.totalHours = () => Object.values(SP.state.time).reduce((a, b) => a + b, 0) / 3600;
})();
