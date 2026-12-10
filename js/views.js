/* Camino al B2 — views & router */
(function () {
  'use strict';
  const SP = window.SP; const esc = SP.esc; const md = SP.md;
  const main = () => document.getElementById('main');
  const go = (h) => { location.hash = h; };
  const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
  const fmtH = (sec) => { const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60); return h ? h + ' h ' + m + ' min' : m + ' min'; };
  const LVL_NAME = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper-intermediate' };

  /* ======================= DASHBOARD ======================= */
  function dashboard() {
    const st = SP.state, ds = SP.deckStats(), streak = SP.streak();
    const todaySec = st.time[SP.today()] || 0, goal = st.settings.dailyGoal * 60;
    const nx = SP.nextStep();
    let nextHtml = '';
    if (nx.finished) nextHtml = '<p>🎉 You have completed the whole course up to B2. Keep reviewing to keep your vocabulary fresh.</p>';
    else if (nx.exam) nextHtml = '<p>All ' + nx.exam + ' units are complete. Time for the <b>' + nx.exam + ' level exam</b>.</p><a class="btn primary" href="#/exam/' + nx.exam + '">Take the ' + nx.exam + ' exam →</a>';
    else if (nx.missing) nextHtml = '<p>Next unit: <b>' + nx.unit.level + ' · ' + nx.unit.n + ' ' + esc(nx.unit.meta.t) + '</b>. Its content has not been written yet (see docs/PROGRESS.md).</p>';
    else nextHtml = '<p class="muted">' + nx.unit.level + ' · Unit ' + nx.unit.n + '</p><h3 class="next-title">' + esc(nx.unit.data.title) + '</h3><p>Next step: <b>' + nx.section.icon + ' ' + esc(nx.section.title || nx.section.label) + '</b></p><a class="btn primary" href="#/unit/' + nx.unit.id + '/' + nx.section.key + '">Continue →</a>';

    const L = SP.currentLevel();
    main().innerHTML = `
      <section class="hero">
        <div><h1>¡Hola! <span class="muted">Ready for today's session?</span></h1>
        <p class="muted">Recommended routine: <b>1)</b> clear your vocabulary reviews, <b>2)</b> continue with the next lesson step, <b>3)</b> reread or re-listen to something you already know.</p></div>
      </section>
      <div class="grid3">
        <div class="card stat"><div class="k">Today</div><div class="v">${Math.round(todaySec / 60)} / ${st.settings.dailyGoal} min</div><div class="bar"><span style="width:${Math.min(100, pct(todaySec, goal))}%"></span></div></div>
        <div class="card stat"><div class="k">Streak</div><div class="v">🔥 ${streak} day${streak === 1 ? '' : 's'}</div><div class="muted small">A day counts after 5+ minutes of study</div></div>
        <div class="card stat"><div class="k">Words in your deck</div><div class="v">${ds.total}</div><div class="muted small">${ds.mature} mastered (interval ≥ 21 days)</div></div>
      </div>
      <div class="grid2">
        <div class="card"><h2>① Vocabulary review</h2>${ds.due ? `<p><b>${ds.due}</b> card${ds.due === 1 ? ' is' : 's are'} due today.</p><a class="btn primary" href="#/review">Start review →</a>` : ds.total ? '<p>✓ No cards due. Come back tomorrow.</p><a class="btn ghost" href="#/review?extra=1">Extra practice</a>' : '<p class="muted">Your deck is empty. Words are added when you pass a unit\'s vocabulary quiz.</p>'}</div>
        <div class="card"><h2>② Continue learning</h2>${nextHtml}</div>
      </div>
      <h2 class="sec-h">Your path to B2</h2>
      <div class="levels">${SP.LEVELS.map((lv) => levelCard(lv, lv === L)).join('')}</div>
      ${st.log.length ? '<h2 class="sec-h">Recent activity</h2><div class="card"><ul class="log">' + st.log.slice(0, 8).map((x) => '<li><span class="muted">' + x.d + '</span> ' + esc(x.t) + '</li>').join('') + '</ul></div>' : ''}
      ${!Object.keys(st.tests).length && !st.placement ? '<div class="card soft"><h3>Not a complete beginner?</h3><p>Take the placement check to unlock a higher level. You can also unlock everything in Settings (free navigation).</p><a class="btn" href="#/placement">Placement check</a></div>' : ''}`;
  }
  function levelCard(L, current) {
    const us = SP.levelUnits(L); const done = us.filter((u) => SP.unitPassed(u.id)).length;
    const unlocked = SP.levelUnlocked(L);
    return `<a class="level-card ${current ? 'current' : ''} ${unlocked ? '' : 'locked'}" href="#/level/${L}">
      <div class="lv">${L}</div><div class="lv-name">${LVL_NAME[L]}</div>
      <div class="bar"><span style="width:${pct(done, us.length)}%"></span></div>
      <div class="small muted">${done}/${us.length} units${SP.examPassed(L) ? ' · ✓ exam passed' : ''}${unlocked ? '' : ' · 🔒'}</div></a>`;
  }

  /* ======================= LEVEL ======================= */
  function level(L) {
    const meta = SP.syllabus[L]; const us = SP.levelUnits(L);
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › ${L}</div>
      <section class="level-head"><div class="lv big">${L}</div><div><h1>${esc(meta.name)}</h1><p>${esc(meta.desc)}</p>
      <p class="muted small">Typical study time: ${esc(meta.hours)} · 12 units, about one week each</p></div></section>
      <details class="card soft"><summary><b>What you will be able to do at the end of ${L}</b></summary><ul>${meta.cando.map((c) => '<li>' + esc(c) + '</li>').join('')}</ul></details>
      <div class="unit-list">${us.map((u) => {
        const unl = SP.unitUnlocked(u.id), p = SP.unitProgress(u.id), passed = SP.unitPassed(u.id);
        return `<a class="unit-row ${unl ? '' : 'locked'} ${passed ? 'passed' : ''}" href="${unl && u.data ? '#/unit/' + u.id + '/overview' : '#/level/' + L}">
          <div class="un">${u.n}</div><div class="ut"><div class="t">${esc(u.data ? u.data.title : u.meta.t)}</div><div class="small muted">${esc(u.meta.g)}</div></div>
          <div class="up">${!u.data ? '<span class="pill">in preparation</span>' : !unl ? '🔒' : passed ? '✓ ' + SP.state.tests[u.id].best + '%' : p + '%'}</div></a>`;
      }).join('')}
      <a class="unit-row exam ${SP.examUnlocked(L) ? '' : 'locked'}" href="${SP.examUnlocked(L) ? '#/exam/' + L : '#/level/' + L}"><div class="un">🎓</div><div class="ut"><div class="t">${L} level exam</div><div class="small muted">Mixed exam over all 12 units · pass mark 75%</div></div><div class="up">${SP.examPassed(L) ? '✓ ' + SP.state.tests['exam-' + L].best + '%' : SP.examUnlocked(L) ? 'Ready' : '🔒'}</div></a>
      </div>`;
  }

  /* ======================= UNIT ======================= */
  function unit(uid, sec, sub) {
    const u = SP.units[uid]; if (!u) { main().innerHTML = '<p>Unit not found.</p>'; return; }
    const meta = SP.allUnits().find((x) => x.id === uid);
    if (!SP.unitUnlocked(uid)) { main().innerHTML = '<div class="card"><h2>🔒 Locked</h2><p>Pass the previous unit test first (or turn on free navigation in Settings).</p><a class="btn" href="#/level/' + meta.level + '">Back to ' + meta.level + '</a></div>'; return; }
    const secs = SP.unitSections(u); sec = sec || 'overview';
    const cur = secs.find((s) => s.key === sec) || secs[0];
    const i = secs.indexOf(cur); const nextSec = secs[i + 1];
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › <a href="#/level/${meta.level}">${meta.level}</a> › Unit ${meta.n}</div>
      <div class="unit-head"><span class="lv">${meta.level}·${meta.n}</span><h1>${esc(u.title)}</h1></div>
      <nav class="tabs">${secs.map((s) => `<a class="${s === cur ? 'on' : ''} ${SP.secDone(uid, s.key) ? 'done' : ''}" href="#/unit/${uid}/${s.key}" title="${esc(s.title || s.label)}">${s.icon} <span>${s.label}</span>${SP.secDone(uid, s.key) ? ' ✓' : ''}</a>`).join('')}</nav>
      <div id="sec" class="section"></div>
      <div class="sec-nav">${i > 0 ? `<a class="btn ghost" href="#/unit/${uid}/${secs[i - 1].key}">← ${secs[i - 1].label}</a>` : '<span></span>'}${nextSec ? `<a class="btn ghost" href="#/unit/${uid}/${nextSec.key}">${nextSec.label} →</a>` : ''}</div>`;
    const box = document.getElementById('sec');
    const nextFn = nextSec ? () => go('#/unit/' + uid + '/' + nextSec.key) : null;
    const nextLbl = nextSec ? 'Next: ' + nextSec.label + ' →' : null;
    if (cur.key === 'overview') overview(u, box, meta);
    else if (cur.key === 'vocab') vocab(u, box, nextFn, nextLbl);
    else if (cur.key.startsWith('grammar')) grammar(u, +cur.key.slice(7), box, nextFn, nextLbl);
    else if (cur.key === 'reading') reading(u, box, nextFn, nextLbl);
    else if (cur.key === 'listening') listening(u, box, nextFn, nextLbl);
    else if (cur.key === 'production') production(u, box, nextFn, nextLbl);
    else if (cur.key === 'test') unitTest(u, box, meta);
    window.scrollTo(0, 0);
  }

  function overview(u, box, meta) {
    SP.state.sections[u.id + ':overview'] = { done: true, date: SP.today() }; SP.save();
    const secs = SP.unitSections(u).filter((s) => s.key !== 'overview');
    box.innerHTML = `<div class="grid2"><div class="card"><h2>In this unit you will learn to…</h2><ul class="goals">${(u.goals || []).map((g) => '<li>' + SP.inline(g) + '</li>').join('')}</ul>
      <p class="muted small">Suggested time: ${esc(u.time || '8–10 hours over one week')}. Work through the sections in order, then come back to the vocabulary reviews every day.</p></div>
      <div class="card"><h2>Unit checklist</h2><ul class="checklist">${secs.map((s) => `<li class="${SP.secDone(u.id, s.key) ? 'done' : ''}"><a href="#/unit/${u.id}/${s.key}">${s.icon} ${esc(s.title || s.label)}</a></li>`).join('')}</ul></div></div>
      ${u.culture ? '<div class="card culture"><h2>🌎 Culture: ' + esc(u.culture.title) + '</h2>' + md(u.culture.text) + '</div>' : ''}
      <div class="row"><a class="btn primary" href="#/unit/${u.id}/vocab">Start with the vocabulary →</a></div>`;
  }

  function vocab(u, box, nextFn, nextLbl) {
    if (!u._vocab) u._vocab = SP.parseVocab(u.vocab);
    const n = SP.vocabList(u).length; const inDeck = SP.unitInDeck(u);
    box.innerHTML = `<div class="card"><div class="row between"><div><h2>Vocabulary (${n} words)</h2><p class="muted small">Click 🔊 to hear each word. Say it aloud and repeat it. Then try the flashcards and the quiz. Passing the quiz (80%) adds these words to your daily review deck.</p></div>
      <div class="row"><button class="btn" id="v-all">▶ Listen to all</button><button class="btn" id="v-flash">🃏 Flashcards</button><button class="btn primary" id="v-quiz">📝 Quiz</button></div></div>
      ${u._vocab.map((g) => `<h3>${esc(g.name)}</h3><div class="vgrid">${g.items.map((v) => `<div class="vitem"><button class="say" data-say="${esc(SP.cleanEs(v.es))}">🔊</button><div><div class="es">${esc(v.es)}</div><div class="en">${esc(v.en)}${v.note ? ' <span class="note">· ' + SP.inline(v.note) + '</span>' : ''}</div></div></div>`).join('')}</div>`).join('')}
      <div class="row">${inDeck ? '<span class="pill ok">✓ In your review deck</span>' : '<button class="btn ghost" id="v-add">+ Add to review deck now</button>'}</div></div><div id="v-run"></div>`;
    const run = box.querySelector('#v-run');
    box.querySelector('#v-all').onclick = async (e) => {
      const b = e.target; if (b.dataset.on) { b.dataset.on = ''; SP.stopSpeech(); b.textContent = '▶ Listen to all'; return; }
      b.dataset.on = '1'; b.textContent = '■ Stop';
      for (const v of SP.vocabList(u)) { if (!b.dataset.on) break; await SP.speak(SP.cleanEs(v.es)); await new Promise((r) => setTimeout(r, 700)); }
      b.dataset.on = ''; b.textContent = '▶ Listen to all';
    };
    const add = box.querySelector('#v-add'); if (add) add.onclick = () => { SP.addCards(u); vocab(u, box, nextFn, nextLbl); };
    box.querySelector('#v-flash').onclick = () => flashcards(SP.shuffle(SP.vocabList(u)), run);
    box.querySelector('#v-quiz').onclick = () => {
      const mk = () => SP.vocabItems([u], Math.min(20, n));
      SP.runExercises(run, mk(), { pass: 80, regen: mk, nextLabel: nextLbl, onNext: nextFn, passMsg: 'Great! These words are now in your review deck.',
        onFinish: (p) => { SP.markSection(u.id, 'vocab', p, p >= 80); if (p >= 80) { const k = SP.addCards(u); SP.logActivity('Passed vocabulary quiz: ' + u.title + ' (' + p + '%)' + (k ? ', +' + k + ' cards' : '')); } } });
      run.scrollIntoView({ behavior: 'smooth' });
    };
  }
  function flashcards(list, box) {
    let i = 0, flipped = false;
    const draw = () => {
      const v = list[i];
      box.innerHTML = `<div class="card flash-wrap"><div class="count">${i + 1} / ${list.length}</div><div class="flash ${flipped ? 'flipped' : ''}"><div class="front">${esc(v.es)}</div>${flipped ? '<div class="back">' + esc(v.en) + (v.note ? '<div class="note">' + SP.inline(v.note) + '</div>' : '') + '</div>' : ''}</div>
      <div class="row center"><button class="btn" data-a="prev">←</button><button class="btn" data-a="say">🔊</button><button class="btn primary" data-a="flip">${flipped ? 'Hide' : 'Show'} meaning</button><button class="btn" data-a="next">→</button></div><p class="muted small center">Keys: Space = flip, ← → = move</p></div>`;
      box.querySelector('[data-a=prev]').onclick = () => { i = (i - 1 + list.length) % list.length; flipped = false; draw(); };
      box.querySelector('[data-a=next]').onclick = () => { i = (i + 1) % list.length; flipped = false; draw(); SP.speak(SP.cleanEs(list[i].es)); };
      box.querySelector('[data-a=flip]').onclick = () => { flipped = !flipped; draw(); };
      box.querySelector('[data-a=say]').onclick = () => SP.speak(SP.cleanEs(v.es));
    };
    const keys = (e) => { if (!document.body.contains(box.querySelector('.flash'))) { document.removeEventListener('keydown', keys); return; } if (e.key === ' ') { e.preventDefault(); box.querySelector('[data-a=flip]').click(); } if (e.key === 'ArrowRight') box.querySelector('[data-a=next]').click(); if (e.key === 'ArrowLeft') box.querySelector('[data-a=prev]').click(); };
    document.addEventListener('keydown', keys);
    draw(); SP.speak(SP.cleanEs(list[0].es)); box.scrollIntoView({ behavior: 'smooth' });
  }

  function grammar(u, gi, box, nextFn, nextLbl) {
    const g = u.grammar[gi]; const key = 'grammar' + gi;
    box.innerHTML = `<article class="card lesson"><h2>${esc(g.title)}</h2>${md(g.explain)}</article>
      <div class="card"><div class="row between"><div><h2>Practice (${(g.ex || []).length} exercises)</h2><p class="muted small">Score 70% or more to complete this lesson. Mistakes are explained at the end. Repeat the set until it feels easy.</p></div><button class="btn primary" id="g-go">Start practice →</button></div><div id="g-run"></div></div>`;
    box.querySelector('#g-go').onclick = (e) => {
      e.target.style.display = 'none';
      SP.runExercises(box.querySelector('#g-run'), g.ex, { pass: 70, nextLabel: nextLbl, onNext: nextFn,
        onFinish: (p) => { SP.markSection(u.id, key, p, p >= 70); if (p >= 70) SP.logActivity('Completed grammar: ' + g.title + ' (' + p + '%)'); } });
    };
  }

  function wrapWords(text) {
    // split the RAW text into words / non-words first, then escape each piece (escaping first would turn " into &quot; and wrap "quot")
    return text.split(/\n\s*\n/).map((para) => '<p>' + para.trim().split(/([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/).map((part, i) => (i % 2 ? '<span class="w">' + esc(part) + '</span>' : esc(part))).join('') + '</p>').join('');
  }
  function bindLookup(root) {
    const pop = document.createElement('div'); pop.className = 'lookup'; pop.style.display = 'none'; document.body.appendChild(pop);
    root.addEventListener('click', (e) => {
      const w = e.target.closest('.w'); if (!w) return;
      const word = w.textContent; const r = SP.lookup(word);
      const rect = w.getBoundingClientRect();
      pop.innerHTML = '<b>' + esc(word) + '</b> <button class="say" data-say="' + esc(word) + '">🔊</button><br>' + (r ? (r.w !== word.toLowerCase() ? '<span class="muted small">(' + esc(r.w) + (r.form ? ': ' + esc(r.form) : '') + ')</span> ' : '') + esc(r.en) : '<span class="muted">Not in the glossary yet: try the context!</span>') + '<div class="small"><a href="#/forms/' + encodeURIComponent(r ? r.w : word.toLowerCase()) + '">All forms →</a></div>';
      pop.style.display = 'block'; pop.style.left = Math.min(window.innerWidth - 260, rect.left + window.scrollX) + 'px'; pop.style.top = (rect.bottom + window.scrollY + 6) + 'px';
      e.stopPropagation(); SP.speak(word);
    });
    const close = (e) => { if (!document.body.contains(root)) { pop.remove(); document.removeEventListener('click', close); return; } if (!e.target.closest('.lookup')) pop.style.display = 'none'; };
    document.addEventListener('click', close);
  }

  function reading(u, box, nextFn, nextLbl) {
    const r = u.reading; const gl = r.gloss ? SP.parseVocab(r.gloss).flatMap((g) => g.items) : [];
    box.innerHTML = `<div class="card"><p class="muted small">📖 <b>How to read:</b> 1) Read once for the general idea, without stopping. 2) Read again and tap any word to see its meaning. 3) Listen to the text while following along. 4) Answer the questions. ${r.intro ? '<br>' + SP.inline(r.intro) : ''}</p>
      <div class="row"><button class="btn" id="r-play">▶ Listen to the text</button><button class="btn ghost" id="r-slow">🐢 Slow</button>${r.en ? '<button class="btn ghost" id="r-en">Show translation</button>' : ''}</div>
      <article class="reading"><h2>${esc(r.title)}</h2>${wrapWords(r.text)}</article><div id="r-en-box" class="translation" style="display:none">${r.en ? md(r.en) : ''}</div>
      ${gl.length ? '<details class="gloss"><summary>Glossary (' + gl.length + ')</summary><div class="vgrid">' + gl.map((v) => `<div class="vitem"><button class="say" data-say="${esc(v.es)}">🔊</button><div><div class="es">${esc(v.es)}</div><div class="en">${esc(v.en)}</div></div></div>`).join('') + '</div></details>' : ''}</div>
      <div class="card"><div class="row between"><h2>Comprehension questions</h2><button class="btn primary" id="r-go">Start →</button></div><div id="r-run"></div></div>`;
    bindLookup(box.querySelector('.reading'));
    const paras = r.text.split(/\n\s*\n/);
    const play = async (b, slow) => { if (b.dataset.on) { b.dataset.on = ''; SP.stopSpeech(); return; } b.dataset.on = '1'; for (const p of paras) { if (!b.dataset.on) break; await SP.speak(p, { slow }); } b.dataset.on = ''; };
    box.querySelector('#r-play').onclick = (e) => play(e.target, false);
    box.querySelector('#r-slow').onclick = (e) => play(e.target, true);
    const enb = box.querySelector('#r-en'); if (enb) enb.onclick = () => { const x = box.querySelector('#r-en-box'); x.style.display = x.style.display === 'none' ? 'block' : 'none'; };
    box.querySelector('#r-go').onclick = (e) => {
      e.target.style.display = 'none';
      SP.runExercises(box.querySelector('#r-run'), r.q, { pass: 70, nextLabel: nextLbl, onNext: nextFn, speakCorrect: false,
        onFinish: (p) => { SP.markSection(u.id, 'reading', p, p >= 70); if (p >= 70) SP.logActivity('Reading: ' + r.title + ' (' + p + '%)'); } });
    };
  }

  function listening(u, box, nextFn, nextLbl) {
    const L = u.listening; const lines = SP.parseLines(L.script);
    const speakers = [...new Set(lines.map((l) => l.who))];
    box.innerHTML = `<div class="card"><h2>🎧 ${esc(L.title)}</h2>${L.intro ? '<p>' + SP.inline(L.intro) + '</p>' : ''}
      <p class="muted small"><b>Step 1:</b> listen twice without the transcript. <b>Step 2:</b> answer the questions. <b>Step 3:</b> read the transcript, then do the dictation and the shadowing practice (repeat each line aloud, copying the rhythm).</p>
      <div class="player">
        <div class="row lp-ctrl"><button class="btn ghost" id="lp-start" title="Back to the start"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M6 5h2v14H6zM20 5v14L9 12z"/></svg></button><button class="btn ghost" id="lp-prev" title="Previous line"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M18 5v14L7 12z"/></svg></button><button class="btn primary" id="lp-play">▶ Play</button><button class="btn ghost" id="lp-next" title="Next line"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M6 5v14l11-7z"/></svg></button><button class="btn ghost" id="lp-end" title="Go to the last line"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg></button><button class="btn" id="lp-slow" aria-pressed="false" title="Play more slowly">🐢 Slow</button></div>
        <input type="range" id="lp-seek" min="0" max="${Math.max(0, lines.length - 1)}" step="1" value="0" aria-label="Position in the dialogue (one step per line)">
        <div class="row between muted small"><span id="lp-time"></span><span id="lp-line"></span></div>
      </div>
      <div class="row"><button class="btn ghost" id="l-tr">Show transcript</button></div>
      <div id="l-script" class="script" style="display:none">${lines.map((l, i) => `<div class="line s${speakers.indexOf(l.who) % 4}"><button class="say-line" data-i="${i}">🔊</button>${l.who ? '<b class="who">' + esc(l.who) + ':</b> ' : ''}<span class="es">${esc(l.es)}</span>${l.en ? '<div class="en">' + esc(l.en) + '</div>' : ''}${SP.hasRecognition ? '<button class="mic" data-i="' + i + '" title="Shadowing: say this line">🎤</button><span class="mic-res" data-r="' + i + '"></span>' : ''}</div>`).join('')}</div></div>
      <div class="card"><div class="row between"><h2>Questions</h2><button class="btn primary" id="l-go">Start →</button></div><div id="l-run"></div></div>
      <div class="card"><div class="row between"><div><h2>Dictation</h2><p class="muted small">Listen and type exactly what you hear. This is extra practice and is not required to complete the section.</p></div><button class="btn" id="l-dict">Start dictation</button></div><div id="l-drun"></div></div>`;
    const voices = SP.dialogueVoices(lines, L.voices);
    const isStage = (l) => /^\(.*\)$/.test(l.es.trim());
    const sayLine = (i, slow) => { const l = lines[i]; if (isStage(l)) return Promise.resolve(); const v = voices[SP.speakerKey(l.who)] || {}; return SP.speak(l.es, { gender: v.gender, variant: v.variant, slow }); };
    /* player: the timeline moves one line at a time (speech cannot jump inside a sentence); drag it, or use the
       buttons, to start over, go back, skip ahead or go straight to the end, while playing or paused */
    const P = { i: 0, playing: false, slow: false, run: 0 };
    const est = (l) => (isStage(l) ? 0 : l.es.length / 13 + 0.35); // rough seconds per line at normal speed
    const secs = lines.map(est), total = secs.reduce((a, b) => a + b, 0);
    const fmt = (t) => Math.floor(t / 60) + ':' + String(Math.round(t % 60)).padStart(2, '0');
    const seek = box.querySelector('#lp-seek'), playBtn = box.querySelector('#lp-play');
    const draw = (i) => {
      i = i == null ? P.i : i; const k = P.slow ? 1.45 : 1;
      seek.value = i; seek.style.setProperty('--pct', (lines.length > 1 ? (i / (lines.length - 1)) * 100 : 0) + '%');
      box.querySelector('#lp-time').textContent = fmt(secs.slice(0, i).reduce((a, b) => a + b, 0) * k) + ' / ' + fmt(total * k);
      box.querySelector('#lp-line').textContent = 'Line ' + (i + 1) + ' of ' + lines.length;
      playBtn.textContent = P.playing ? '⏸ Pause' : '▶ Play';
      box.querySelectorAll('.line').forEach((x, j) => x.classList.toggle('playing', P.playing && j === P.i));
    };
    const play = async () => {
      const my = ++P.run; P.playing = true; if (P.i >= lines.length) P.i = 0;
      while (P.i < lines.length) {
        draw(); await sayLine(P.i, P.slow); if (my !== P.run) return;
        await new Promise((r) => setTimeout(r, 350)); if (my !== P.run) return;
        if (P.i === lines.length - 1) break; P.i++;
      }
      P.playing = false; P.i = 0; draw(); // finished: back to the start, ready to listen again
    };
    const pause = () => { P.run++; P.playing = false; SP.stopSpeech(); draw(); };
    const goTo = (i) => { const was = P.playing; if (was) { P.run++; SP.stopSpeech(); } P.i = Math.max(0, Math.min(lines.length - 1, i)); if (was) play(); else draw(); };
    playBtn.onclick = () => (P.playing ? pause() : play());
    box.querySelector('#lp-start').onclick = () => goTo(0);
    box.querySelector('#lp-prev').onclick = () => goTo(P.i - 1);
    box.querySelector('#lp-next').onclick = () => goTo(P.i + 1);
    box.querySelector('#lp-end').onclick = () => goTo(lines.length - 1);
    box.querySelector('#lp-slow').onclick = (e) => { P.slow = !P.slow; e.currentTarget.setAttribute('aria-pressed', P.slow); e.currentTarget.classList.toggle('on', P.slow); e.currentTarget.textContent = P.slow ? '🐢 Slow: on' : '🐢 Slow'; draw(); };
    seek.oninput = () => draw(+seek.value);   // while dragging: just show where you are
    seek.onchange = () => goTo(+seek.value);  // on release: jump there (and keep playing if it was playing)
    draw();
    window.addEventListener('hashchange', () => { if (P.playing) pause(); }, { once: true });
    box.querySelector('#l-tr').onclick = (e) => { const s = box.querySelector('#l-script'); const on = s.style.display === 'none'; s.style.display = on ? 'block' : 'none'; e.target.textContent = on ? 'Hide transcript' : 'Show transcript'; };
    box.querySelectorAll('.say-line').forEach((b) => (b.onclick = () => { if (P.playing) pause(); SP.stopSpeech(); sayLine(+b.dataset.i); }));
    box.querySelectorAll('.mic').forEach((b) => (b.onclick = async () => {
      const i = +b.dataset.i; const out = box.querySelector('[data-r="' + i + '"]'); out.textContent = '…listening'; b.classList.add('rec');
      try { const alts = await SP.listen(); const best = Math.max(...alts.map((a) => SP.similarity(a, lines[i].es))); out.innerHTML = (best >= 0.85 ? '✅ ' : best >= 0.6 ? '🟡 ' : '❌ ') + Math.round(best * 100) + '% <span class="muted small">heard: “' + esc(alts[0]) + '”</span>'; }
      catch (err) { out.textContent = '⚠ ' + err.message; }
      b.classList.remove('rec');
    }));
    box.querySelector('#l-go').onclick = (e) => {
      e.target.style.display = 'none';
      SP.runExercises(box.querySelector('#l-run'), L.q, { pass: 70, nextLabel: nextLbl, onNext: nextFn, speakCorrect: false,
        onFinish: (p) => { SP.markSection(u.id, 'listening', p, p >= 70); if (p >= 70) SP.logActivity('Listening: ' + L.title + ' (' + p + '%)'); } });
    };
    box.querySelector('#l-dict').onclick = () => SP.runExercises(box.querySelector('#l-drun'), SP.dictationItems([u], 6), { pass: 60, passMsg: 'Good ear!', speakCorrect: false });
  }

  function production(u, box, nextFn, nextLbl) {
    const P = u.production; const saved = SP.state.writing[u.id] || '';
    box.innerHTML = `<div class="card"><h2>✍️ Writing task</h2>${md(P.writing)}
      <textarea id="p-txt" rows="10" placeholder="Escribe aquí… (your text is saved automatically on this device)">${esc(saved)}</textarea>
      <div class="row between"><span class="muted small" id="p-wc"></span><button class="btn ghost" id="p-model">Show model answer</button></div>
      <div class="ai-box"><div class="row"><button class="btn primary" id="p-ai">✨ Check my writing with AI</button><span class="muted small" id="p-ai-note"></span></div><div id="p-ai-out"></div></div>
      <div id="p-mod" class="model" style="display:none">${P.model ? '<h3>Model answer</h3>' + wrapWords(P.model) : ''}</div>
      ${P.checklist ? '<h3>Self-check before you finish</h3><ul class="checks">' + P.checklist.map((c, i) => '<li><label><input type="checkbox" data-c="' + i + '"> ' + SP.inline(c) + '</label></li>').join('') + '</ul>' : ''}</div>
      ${P.speaking ? '<div class="card"><h2>🗣️ Speaking task</h2>' + md(P.speaking) + '<p class="muted small">Record yourself on your phone, or speak aloud for 1–2 minutes. Listen back: did you use this unit\'s vocabulary and grammar?</p></div>' : ''}
      <div class="row"><button class="btn primary" id="p-done">${SP.secDone(u.id, 'production') ? '✓ Completed' : 'Mark as completed'}</button></div>`;
    bindLookup(box.querySelector('#p-mod'));
    const ta = box.querySelector('#p-txt'), wc = box.querySelector('#p-wc');
    ta.after(SP.charBar(ta));
    const upd = () => { const n = (ta.value.trim().match(/\S+/g) || []).length; wc.textContent = n + ' words' + (P.words ? ' (target: ' + P.words + ')' : ''); };
    ta.oninput = () => { SP.state.writing[u.id] = ta.value; SP.save(); upd(); }; upd();
    aiFeedback(u, box, ta);
    box.querySelector('#p-model').onclick = () => { const m = box.querySelector('#p-mod'); m.style.display = m.style.display === 'none' ? 'block' : 'none'; };
    box.querySelector('#p-done').onclick = () => { SP.markSection(u.id, 'production', 100, true); SP.logActivity('Completed writing & speaking: ' + u.title); if (nextFn) nextFn(); else production(u, box); };
  }

  /* ---------- AI writing feedback (Claude, through the Supabase Edge Function) ---------- */
  function markErrors(text, errors) {
    const spans = [];
    (errors || []).forEach((e, i) => {
      const o = (e.original || '').trim(); if (!o) return;
      let at = text.indexOf(o), from = 0;
      while (at >= 0 && spans.some((s) => at < s.end && at + o.length > s.start)) { from = at + 1; at = text.indexOf(o, from); }
      if (at >= 0) spans.push({ start: at, end: at + o.length, i });
    });
    spans.sort((a, b) => a.start - b.start);
    let out = '', pos = 0;
    spans.forEach((s) => { out += esc(text.slice(pos, s.start)) + '<mark class="ai-err" data-e="' + s.i + '">' + esc(text.slice(s.start, s.end)) + '<sup>' + (s.i + 1) + '</sup></mark>'; pos = s.end; });
    return (out + esc(text.slice(pos))).replace(/\n/g, '<br>');
  }
  const VERDICT = { yes: ['good', 'Makes sense'], mostly: ['good', 'Mostly makes sense'], partly: ['warn', 'Partly unclear'], no: ['bad', 'Hard to understand'],
    complete: ['good', 'Task complete'], partial: ['warn', 'Task partly done'], off_topic: ['bad', 'Off topic'] };
  const pill = (v) => { const p = VERDICT[v] || ['', v]; return '<span class="ai-pill ' + p[0] + '">' + esc(p[1]) + '</span>'; };
  function renderFeedback(fb, submitted, current, when) {
    const o = fb.overall || {}, ms = fb.makes_sense || {}, tc = fb.task_completion || {};
    const errs = fb.errors || [];
    const list = (a) => (a && a.length ? '<ul>' + a.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '');
    return `<div class="ai-fb">
      ${submitted.trim() !== current.trim() ? '<div class="warn small">This feedback is for an earlier version of your text' + (when ? ' (' + esc(new Date(when).toLocaleString()) + ')' : '') + '. Check again to mark the new version.</div>' : ''}
      <div class="ai-head"><div class="ai-score">${esc(String(o.score ?? '?'))}<small>/10</small></div>
        <div><div>${pill(ms.verdict)} ${pill(tc.verdict)} ${o.cefr_estimate ? '<span class="ai-pill">Level: ' + esc(o.cefr_estimate) + '</span>' : ''}</div><p>${esc(o.summary || '')}</p></div></div>
      ${ms.comment ? '<p><b>Does it make sense?</b> ' + esc(ms.comment) + '</p>' : ''}
      ${tc.comment || (tc.missing && tc.missing.length) ? '<p><b>The task:</b> ' + esc(tc.comment || '') + '</p>' + list(tc.missing) : ''}
      ${(fb.criteria || []).length ? '<table class="ai-crit">' + fb.criteria.map((c) => '<tr><td>' + esc(c.name) + '</td><td class="n">' + esc(String(c.score)) + '/10</td><td>' + esc(c.comment) + '</td></tr>').join('') + '</table>' : ''}
      <h3>${errs.length ? errs.length + ' correction' + (errs.length > 1 ? 's' : '') : 'No errors found 🎉'}</h3>
      ${errs.length ? '<div class="ai-text">' + markErrors(submitted, errs) + '</div><ol class="ai-errs">' + errs.map((e) => '<li><s>' + esc(e.original) + '</s> → <b>' + esc(e.correction) + '</b> <span class="ai-type">' + esc(e.type) + '</span><br><span class="muted">' + esc(e.explanation) + '</span></li>').join('') + '</ol>' : ''}
      ${fb.corrected_text && errs.length ? '<details><summary>Corrected version</summary><div class="ai-text">' + esc(fb.corrected_text).replace(/\n/g, '<br>') + '</div></details>' : ''}
      ${fb.strengths && fb.strengths.length ? '<h3>What you did well</h3>' + list(fb.strengths) : ''}
      ${fb.next_steps && fb.next_steps.length ? '<h3>Practise next</h3>' + list(fb.next_steps) : ''}
      <p class="muted small">AI feedback can be wrong. If a correction looks strange, check it in the grammar section or the dictionary.</p></div>`;
  }
  function aiFeedback(u, box, ta) {
    const btn = box.querySelector('#p-ai'), note = box.querySelector('#p-ai-note'), out = box.querySelector('#p-ai-out');
    const C = SP.cloud;
    if (!C || !C.configured) { btn.disabled = true; note.textContent = 'AI feedback works in the online version of the app, when you are signed in.'; return; }
    const signInNote = () => { note.innerHTML = '<a href="#/settings">Sign in</a> to get AI feedback on your writing.'; };
    let last = null;
    const loadLast = () => C.latestFeedback(u.id).then((r) => { if (r && r.feedback && !out.innerHTML && document.body.contains(out)) { last = r; out.innerHTML = renderFeedback(r.feedback, r.submitted, ta.value, r.created_at); } });
    if (C.feedbackAvailable()) loadLast();
    else { signInNote(); setTimeout(() => { if (C.feedbackAvailable() && document.body.contains(out)) { note.textContent = ''; loadLast(); } }, 2500); } // the session may still be loading
    btn.onclick = async () => {
      if (!C.feedbackAvailable()) { signInNote(); return; }
      const text = ta.value.trim();
      if ((text.match(/\S+/g) || []).length < 5) { note.textContent = 'Write at least a few sentences first.'; return; }
      if (last && last.submitted.trim() === text) { note.textContent = 'This exact text has already been checked: change it and check again.'; return; }
      const P = u.production;
      btn.disabled = true; note.textContent = 'The AI teacher is reading your text… (usually 15–40 seconds)';
      try {
        const r = await C.requestFeedback({ unitId: u.id, level: u.id.slice(0, 2), unitTitle: u.title, goals: u.goals || [], task: P.writing, words: P.words || '', checklist: P.checklist || [], text });
        last = { feedback: r.feedback, submitted: text, created_at: r.created_at };
        out.innerHTML = renderFeedback(r.feedback, text, ta.value, r.created_at);
        note.textContent = r.remaining != null ? (r.bonus ? r.todayLeft + ' AI check' + (r.todayLeft === 1 ? '' : 's') + ' left today, plus ' + r.bonus + ' extra.' : r.remaining + ' AI check' + (r.remaining === 1 ? '' : 's') + ' left today.') : '';
        SP.logActivity('AI feedback on writing: ' + u.title);
      } catch (e) { note.textContent = e.message || String(e); }
      btn.disabled = false;
    };
  }

  function unitTest(u, box, meta) {
    const t = SP.state.tests[u.id];
    const all = SP.unitSections(u).filter((s) => !['overview', 'test'].includes(s.key));
    const missing = all.filter((s) => !SP.secDone(u.id, s.key));
    box.innerHTML = `<div class="card"><h2>🏁 Unit test</h2><p>25 questions drawn at random from this unit: vocabulary, grammar and dictation. You need <b>80%</b> to pass and unlock the next unit. Each attempt has different questions.</p>
      ${missing.length ? '<div class="warn">You have not completed: ' + missing.map((s) => esc(s.title || s.label)).join(', ') + '. We recommend finishing them first.</div>' : ''}
      ${t ? '<p>Best score so far: <b>' + t.best + '%</b> ' + (t.passed ? '✓ passed' : '') + '</p>' : ''}
      <button class="btn primary" id="t-go">Start test</button><div id="t-run"></div></div>`;
    box.querySelector('#t-go').onclick = (e) => {
      e.target.style.display = 'none';
      const all2 = SP.allUnits(); const idx = all2.findIndex((x) => x.id === u.id); const nxt = all2[idx + 1];
      const lastOfLevel = !nxt || nxt.level !== meta.level;
      SP.runExercises(box.querySelector('#t-run'), SP.unitTest(u), {
        pass: 80, regen: () => SP.unitTest(u), passMsg: '¡Enhorabuena! Unit passed.',
        nextLabel: lastOfLevel ? 'Go to the ' + meta.level + ' level →' : 'Next unit →', onNext: () => go(lastOfLevel ? '#/level/' + meta.level : '#/unit/' + nxt.id + '/overview'),
        onFinish: (p) => { const prev = SP.state.tests[u.id] || {}; SP.state.tests[u.id] = { best: Math.max(prev.best || 0, p), passed: prev.passed || p >= 80, date: SP.today() }; SP.save(); SP.logActivity('Unit test ' + meta.level + '·' + meta.n + ': ' + p + '%' + (p >= 80 ? ' ✓' : '')); }
      });
    };
  }

  /* ======================= REVIEW (SRS) ======================= */
  function review(q) {
    let queue = SP.shuffle(SP.dueCards()).slice(0, 200);
    if (!queue.length && /extra/.test(q || '')) queue = SP.sample(Object.entries(SP.state.srs).map(([id, c]) => Object.assign({ id, extra: true }, c)), 20);
    if (!queue.length) { main().innerHTML = '<div class="card"><h2>✓ All done for today</h2><p>No cards are due. Your deck: ' + SP.deckStats().total + ' words.</p><a class="btn" href="#/review?extra=1">Extra practice (does not change the schedule)</a> <a class="btn ghost" href="#/">Home</a></div>'; return; }
    let done = 0; const total = queue.length; let mode = localStorage.getItem('caminoB2.revmode') || 'mixed';
    const draw = () => {
      if (!queue.length) { SP.logActivity('Reviewed ' + done + ' cards'); main().innerHTML = '<div class="card center"><h2>🎉 Review complete</h2><p>' + done + ' cards reviewed.</p><a class="btn primary" href="#/">Back home</a></div>'; return; }
      const c = queue[0]; const dir = mode === 'mixed' ? (c.reps % 2 === 0 ? 'es' : 'en') : mode;
      main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Review</div><div class="card review"><div class="row between"><div class="muted">${done} done · ${queue.length} left${c.extra ? ' · extra practice' : ''}</div>
        <select id="rv-mode"><option value="mixed">Mixed directions</option><option value="es">Spanish → English</option><option value="en">English → Spanish</option></select></div>
        <div class="bar"><span style="width:${pct(done, total)}%"></span></div>
        <div class="flash"><div class="front">${esc(dir === 'es' ? c.es : c.en)}</div><div class="back" id="rv-back" style="visibility:hidden">${esc(dir === 'es' ? c.en : c.es)}</div></div>
        ${dir === 'en' ? '<input id="rv-in" class="free" placeholder="Type the Spanish (optional), then press Enter" autocomplete="off">' : ''}
        <div class="row center" id="rv-show"><button class="btn primary" id="rv-reveal">Show answer <kbd>Enter</kbd></button></div>
        <div class="row center grades" id="rv-grades" style="display:none"><button class="btn bad" data-g="0">Again<kbd>1</kbd></button><button class="btn" data-g="1">Hard<kbd>2</kbd></button><button class="btn good" data-g="2">Good<kbd>3</kbd><kbd>Enter</kbd></button><button class="btn" data-g="3">Easy<kbd>4</kbd></button></div>
        <p class="muted small center">From: ${esc(unitName(c.u))}</p></div>`;
      if (SP.$('#rv-in')) SP.$('#rv-in').after(SP.charBar(SP.$('#rv-in')));
      const sel = SP.$('#rv-mode'); sel.value = mode; sel.onchange = () => { mode = sel.value; localStorage.setItem('caminoB2.revmode', mode); draw(); };
      if (dir === 'es') SP.speak(SP.cleanEs(c.es));
      const inp = SP.$('#rv-in'); if (inp) inp.focus();
      let shown = false;
      const reveal = () => {
        if (shown) return; shown = true; SP.$('#rv-back').style.visibility = 'visible'; SP.$('#rv-show').style.display = 'none'; SP.$('#rv-grades').style.display = 'flex';
        if (inp) { const r = SP.compare(inp.value, SP.esVariants(c.es), true); inp.classList.add(r === 'no' ? 'bad' : r === 'accent' ? 'meh' : 'good'); inp.disabled = true; }
        SP.speak(SP.cleanEs(c.es));
      };
      SP.$('#rv-reveal').onclick = reveal;
      main().querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => grade(+b.dataset.g)));
      const grade = (g) => {
        if (!shown) return; queue.shift();
        if (!c.extra) { SP.grade(c.id, g); if (g === 0) queue.splice(Math.min(queue.length, 4), 0, Object.assign({}, c, { reps: c.reps + 1 })); }
        done++; draw();
      };
      // keys: Enter shows the answer, then 1–4 grade (Enter = Good). Space and Tab are only for typing (Tab still applies a
      // spelling/accent suggestion when its bar is open) and never move on or leave the answer box.
      SP._revKeys = (e) => {
        if (!SP.$('.review') || e.defaultPrevented || e.isComposing) return;
        if (e.key === 'Tab' && e.target === inp) { e.preventDefault(); return; }
        if (e.key === 'Enter' && !shown) { e.preventDefault(); reveal(); }
        else if (shown && /^[1-4]$/.test(e.key)) { e.preventDefault(); grade(+e.key - 1); } // the digit must not land in the next card's box
        else if (shown && e.key === 'Enter') { e.preventDefault(); grade(2); }
      };
    };
    document.removeEventListener('keydown', SP._revKeyWrap || (() => { })); SP._revKeyWrap = (e) => SP._revKeys && SP._revKeys(e); document.addEventListener('keydown', SP._revKeyWrap);
    draw();
  }
  function unitName(uid) { const u = SP.units[uid]; const m = SP.allUnits().find((x) => x.id === uid); return m ? m.level + '·' + m.n + ' ' + (u ? u.title : '') : uid; }

  /* ======================= EXAM / PLACEMENT ======================= */
  function exam(L) {
    if (!SP.examUnlocked(L)) { main().innerHTML = '<div class="card"><h2>🔒 Exam locked</h2><p>Pass all 12 unit tests of ' + L + ' first.</p></div>'; return; }
    const t = SP.state.tests['exam-' + L];
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › <a href="#/level/${L}">${L}</a> › Exam</div><div class="card"><h1>🎓 ${L} level exam</h1>
      <p>50 questions covering all 12 units: vocabulary, grammar and dictation. Pass mark: <b>75%</b>. Passing unlocks the next level. Take your time: there is no timer. Do it in one sitting, without notes.</p>
      ${t ? '<p>Best score: <b>' + t.best + '%</b> ' + (t.passed ? '✓ passed' : '') + '</p>' : ''}<button class="btn primary" id="x-go">Start exam</button><div id="x-run"></div></div>`;
    SP.$('#x-go').onclick = (e) => {
      e.target.style.display = 'none';
      const nl = SP.LEVELS[SP.LEVELS.indexOf(L) + 1];
      SP.runExercises(SP.$('#x-run'), SP.levelExam(L), { pass: 75, passMsg: '¡Felicidades! You have completed level ' + L + '.', nextLabel: nl ? 'Start ' + nl + ' →' : 'Home', onNext: () => go(nl ? '#/level/' + nl : '#/'),
        onFinish: (p) => { const prev = SP.state.tests['exam-' + L] || {}; SP.state.tests['exam-' + L] = { best: Math.max(prev.best || 0, p), passed: prev.passed || p >= 75, date: SP.today() }; SP.save(); SP.logActivity(L + ' level exam: ' + p + '%' + (p >= 75 ? ' 🎓' : '')); } });
    };
  }
  function placement() {
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Placement</div><div class="card"><h1>Placement check</h1><p>This is a short test for each level, starting with A1. Score 80% or more to move on to the next level. When you stop, the levels you passed are unlocked. Your deck stays empty: add the vocabulary of earlier units manually from each unit's Vocabulary page if you want to review it.</p><button class="btn primary" id="pl-go">Start with A1</button><div id="pl-run"></div></div>`;
    const stage = (i) => {
      const L = SP.LEVELS[i];
      SP.$('#pl-run').innerHTML = '<h2>Level ' + L + '</h2><div id="pl-r"></div>';
      SP.runExercises(SP.$('#pl-r'), SP.placementTest(L), { pass: 80, passMsg: 'You know ' + L + ' material well.', nextLabel: i < 2 ? 'Continue to ' + SP.LEVELS[i + 1] + ' →' : null, onNext: () => stage(i + 1),
        onFinish: (p) => { if (p >= 80) { SP.state.placement = SP.LEVELS[Math.min(3, i + 1)]; SP.save(); SP.logActivity('Placement: ' + L + ' passed, ' + SP.state.placement + ' unlocked'); } } });
    };
    SP.$('#pl-go').onclick = (e) => { e.target.style.display = 'none'; stage(0); };
  }

  /* ======================= REFERENCE / DICTIONARY ======================= */
  function reference() {
    main().innerHTML = '<div class="crumbs"><a href="#/">Home</a> › Grammar reference</div><h1>Grammar reference</h1><input id="gr-q" class="free" placeholder="Search grammar topics (e.g. subjuntivo, ser, pronouns)…"><div id="gr-list"></div>';
    const items = SP.allUnits().filter((u) => u.data).flatMap((u) => (u.data.grammar || []).map((g, i) => ({ u, g, i })));
    const draw = (q) => {
      q = SP.norm(q || '');
      SP.$('#gr-list').innerHTML = SP.LEVELS.map((L) => { const it = items.filter((x) => x.u.level === L && (!q || SP.norm(x.g.title + ' ' + x.g.explain).includes(q))); return it.length ? '<h2 class="sec-h">' + L + '</h2><div class="card"><ul class="ref">' + it.map((x) => '<li><a href="#/unit/' + x.u.id + '/grammar' + x.i + '">' + esc(x.g.title) + '</a> <span class="muted small">· Unit ' + x.u.n + ' ' + esc(x.u.data.title) + (SP.unitUnlocked(x.u.id) ? '' : ' 🔒') + '</span></li>').join('') + '</ul></div>' : ''; }).join('') || '<p class="muted">No results.</p>';
    };
    SP.$('#gr-q').oninput = (e) => draw(e.target.value); draw();
  }
  const DICT = { sort: 'rec', page: 1, q: '' }; // kept while the app is open
  function dictionary() {
    main().innerHTML = '<div class="crumbs"><a href="#/">Home</a> › Dictionary</div><h1>Course dictionary</h1><p class="muted">Every word used in the course: unit word lists, reading glossaries and the words that appear in texts and exercises. Search in Spanish or English (any form works: <i>estuches</i>, <i>dímelo</i>, <i>fuimos</i>).</p>' +
      '<input id="d-q" class="free" placeholder="Search…">' +
      '<div class="row d-tools"><label class="small">Sort <select id="d-sort"><option value="rec">Recommended (course order)</option><option value="az">Alphabetical A → Z</option><option value="za">Alphabetical Z → A</option></select></label></div>' +
      '<div id="d-list" class="card"></div>';
    // unit word lists first (course order), then reading glossaries, then the extra and basic word lists:
    // every word used anywhere in the course can be found here
    const all = SP.allUnits().filter((u) => u.data).flatMap((u) => SP.vocabList(u.data).map((v) => Object.assign({ L: u.level, n: u.n }, v)));
    const have = new Set(all.map((v) => SP.norm(v.es)));
    const more = (list, tag) => list.forEach((v) => { const k = SP.norm(v.es); if (!have.has(k)) { have.add(k); all.push(Object.assign({ tag }, v)); } });
    SP.allUnits().filter((u) => u.data && u.data.reading && u.data.reading.gloss).forEach((u) => more(SP.parseVocab(u.data.reading.gloss).flatMap((g) => g.items), u.level + '·' + u.n + ' reading'));
    if (SP.extraLexicon) more(SP.parseVocab(SP.extraLexicon).flatMap((g) => g.items), 'extra');
    if (SP.coreLexicon) more(SP.parseVocab(SP.coreLexicon).flatMap((g) => g.items), 'basic');
    const key = (v) => SP.norm(v.es).replace(/^(el\/la|los\/las|el|la|los|las|un|una|unos|unas) /, '');
    const PER = 100;
    const pager = (page, pages) => pages < 2 ? '' : `<div class="pager row">
      <button class="btn small ghost" data-pg="1" ${page === 1 ? 'disabled' : ''} title="First page">«</button>
      <button class="btn small ghost" data-pg="${page - 1}" ${page === 1 ? 'disabled' : ''} title="Previous page">‹ Prev</button>
      <span class="small">Page <input class="pg-in" type="number" min="1" max="${pages}" value="${page}" aria-label="Page number"> of ${pages}</span>
      <button class="btn small ghost" data-pg="${page + 1}" ${page === pages ? 'disabled' : ''} title="Next page">Next ›</button>
      <button class="btn small ghost" data-pg="${pages}" ${page === pages ? 'disabled' : ''} title="Last page">»</button></div>`;
    const draw = (scroll) => {
      const q = SP.norm(DICT.q || '');
      let r = q ? all.filter((v) => SP.norm(v.es).includes(q) || SP.norm(v.en).includes(q)) : all.slice();
      // a form of a word ("estuches", "dímelo", "fuimos"): show its dictionary entry first
      const lk = q && !/\s/.test(q) ? SP.lookup(DICT.q.trim()) : null;
      if (lk) {
        const base = SP.norm(lk.w), isIt = (v) => SP.norm(v.es).replace(/\(.*?\)/g, ' ').split(/[\s\/,;]+/).includes(base);
        const exact = (v) => SP.norm(v.es).replace(/\(.*?\)/g, '').replace(/^(el|la|los|las)\s+/, '').trim().split(/\s*[\/,;]\s*/)[0] === base;
        const top = all.filter(isIt).sort((a, b) => exact(b) - exact(a)); r = top.concat(r.filter((v) => !top.includes(v)));
      }
      if (DICT.sort !== 'rec') { r.sort((a, b) => key(a).localeCompare(key(b), 'es')); if (DICT.sort === 'za') r.reverse(); }
      const pages = Math.max(1, Math.ceil(r.length / PER));
      DICT.page = Math.min(Math.max(1, DICT.page), pages);
      const from = (DICT.page - 1) * PER, shown = r.slice(from, from + PER);
      const info = (q ? r.length + ' results' : all.length + ' words in the course') + (r.length ? ' · showing ' + (from + 1) + '–' + (from + shown.length) : '');
      const box = SP.$('#d-list');
      box.innerHTML = '<p class="muted small">' + info + '</p>' + pager(DICT.page, pages) + '<div class="vgrid">' + shown.map((v) => `<div class="vitem"><button class="say" data-say="${esc(SP.cleanEs(v.es))}">🔊</button><div><div class="es">${esc(v.es)} <span class="pill tiny"${v.tag === 'extra' || v.tag === 'basic' ? ' title="Used in the course texts and exercises"' : ''}>${v.tag || v.L + '·' + v.n}</span> <a class="pill tiny" href="#/forms/${encodeURIComponent(v.es.replace(/^(el|la|los|las)\s+/, '').split(/\s*\/\s*|\s*;/)[0].replace(/\s*\(.*?\)/g, '').trim())}" title="All forms">forms</a></div><div class="en">${esc(v.en)}</div></div></div>`).join('') + '</div>' + pager(DICT.page, pages);
      const go = (n) => { DICT.page = n; draw(true); };
      box.querySelectorAll('[data-pg]').forEach((b) => { b.onclick = () => go(+b.dataset.pg); });
      box.querySelectorAll('.pg-in').forEach((i) => {
        const jump = () => { const n = parseInt(i.value, 10); if (n >= 1) go(Math.min(n, pages)); else i.value = DICT.page; };
        i.onchange = jump; i.onkeydown = (e) => { if (e.key === 'Enter') jump(); };
      });
      if (scroll) SP.$('#d-q').scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
    const qi = SP.$('#d-q'), so = SP.$('#d-sort');
    qi.value = DICT.q; so.value = DICT.sort;
    qi.after(SP.charBar(qi));
    qi.oninput = (e) => { DICT.q = e.target.value; DICT.page = 1; draw(); };
    so.onchange = () => { DICT.sort = so.value; DICT.page = 1; draw(); };
    draw();
  }

  /* ======================= STATS ======================= */
  function stats() {
    const st = SP.state; const ds = SP.deckStats();
    const days = []; for (let i = 27; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); days.push({ iso, m: Math.round((st.time[iso] || 0) / 60) }); }
    const max = Math.max(st.settings.dailyGoal, ...days.map((d) => d.m));
    const tot = SP.totalHours();
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Progress</div><h1>Your progress</h1>
      <div class="grid3"><div class="card stat"><div class="k">Total study time</div><div class="v">${fmtH(tot * 3600)}</div><div class="muted small">B2 usually needs about 560–650 h in total</div></div>
      <div class="card stat"><div class="k">Units passed</div><div class="v">${SP.allUnits().filter((u) => SP.unitPassed(u.id)).length} / 48</div></div>
      <div class="card stat"><div class="k">Vocabulary</div><div class="v">${ds.total} words</div><div class="muted small">${ds.mature} mastered · ${ds.young} learning</div></div></div>
      <div class="card"><h2>Last 28 days (minutes)</h2><div class="chart">${days.map((d) => `<div class="col" title="${d.iso}: ${d.m} min"><span style="height:${pct(d.m, max)}%" class="${d.m >= st.settings.dailyGoal ? 'met' : ''}"></span></div>`).join('')}</div><div class="row between muted small"><span>${days[0].iso}</span><span>goal: ${st.settings.dailyGoal} min/day</span><span>today</span></div></div>
      <div class="card"><h2>Test results</h2><div class="tbl"><table><thead><tr><th>Level</th>${Array.from({ length: 12 }, (_, i) => '<th>' + (i + 1) + '</th>').join('')}<th>Exam</th></tr></thead><tbody>${SP.LEVELS.map((L) => '<tr><td><b>' + L + '</b></td>' + SP.levelUnits(L).map((u) => { const t = st.tests[u.id]; return '<td class="' + (t ? (t.passed ? 'okc' : 'badc') : '') + '">' + (t ? t.best : '·') + '</td>'; }).join('') + '<td class="' + (st.tests['exam-' + L] ? (st.tests['exam-' + L].passed ? 'okc' : 'badc') : '') + '">' + (st.tests['exam-' + L] ? st.tests['exam-' + L].best : '·') + '</td></tr>').join('')}</tbody></table></div></div>`;
  }

  /* ======================= ADMIN: AI checks (only for rows in app_admins) ======================= */
  function adminCard(el) {
    const C = SP.cloud; el.hidden = false;
    el.innerHTML = `<h2>🛠 Admin: AI writing checks</h2>
      <p class="muted small">Give a user (or yourself) more AI checks. <b>Daily limit</b> replaces the default for that user (empty = default).
      <b>Extra checks</b> are used only after the day's limit is reached and never expire. A failed check is always given back.</p>
      <div class="row"><input id="ad-email" class="free" type="email" placeholder="user@example.com" autocomplete="off" style="flex:1;min-width:14rem">
        <button class="btn" id="ad-me">Me</button><button class="btn primary" id="ad-get">Look up</button></div>
      <div id="ad-user"></div><p id="ad-msg" class="small"></p>
      <details id="ad-list"><summary>Users with a custom allowance</summary><div id="ad-rows" class="small muted">Loading…</div></details>`;
    const $ = (q) => el.querySelector(q), say = (t, bad) => { $('#ad-msg').textContent = t; $('#ad-msg').className = 'small ' + (bad ? 'bad-t' : 'muted'); };
    const show = (d) => {
      const lim = d.daily_limit == null ? d.default_limit : d.daily_limit;
      $('#ad-user').innerHTML = `<div class="ad-box"><div><b>${esc(d.user.email)}</b></div>
        <div class="small muted">Today: <b>${d.used_today}</b> of ${lim} used${d.daily_limit == null ? ' (default limit)' : ' (custom limit)'} · extra checks left: <b>${d.bonus}</b>${d.updated_at ? ' · changed ' + esc(d.updated_at.slice(0, 10)) : ''}</div>
        <div class="row"><label class="small">Daily limit <input id="ad-lim" type="number" min="0" max="1000" value="${d.daily_limit == null ? '' : d.daily_limit}" placeholder="${d.default_limit} (default)" style="width:7.5rem"></label>
          <button class="btn" id="ad-save-lim">Save limit</button></div>
        <div class="row"><label class="small">Extra checks <input id="ad-add" type="number" min="-100000" max="100000" value="10" style="width:6rem"></label>
          <button class="btn" id="ad-add-btn">Add</button><button class="btn ghost" id="ad-zero">Set to 0</button></div>
        <div class="row"><input id="ad-note" class="free" placeholder="Note (optional, e.g. why)" value="${esc(d.note || '')}" maxlength="300" style="flex:1"><button class="btn ghost" id="ad-save-note">Save note</button></div></div>`;
      const set = async (p, done) => { try { show(await C.aiAdmin(Object.assign({ action: 'set', email: d.user.email }, p))); say(done); loadList(); } catch (e) { say(e.message, true); } };
      $('#ad-save-lim').onclick = () => { const v = $('#ad-lim').value.trim(); set({ daily_limit: v === '' ? null : parseInt(v, 10) }, v === '' ? 'Back to the default limit.' : 'Daily limit saved.'); };
      $('#ad-add-btn').onclick = () => { const n = parseInt($('#ad-add').value, 10); if (!n) return say('Enter a number (negative to remove).', true); set({ bonus_add: n }, (n > 0 ? 'Added ' : 'Removed ') + Math.abs(n) + ' extra check' + (Math.abs(n) === 1 ? '' : 's') + '.'); };
      $('#ad-zero').onclick = () => set({ bonus_set: 0 }, 'Extra checks set to 0.');
      $('#ad-save-note').onclick = () => set({ note: $('#ad-note').value }, 'Note saved.');
    };
    const lookUp = async () => { const email = $('#ad-email').value.trim(); if (!email) return say('Enter an e-mail address.', true); say('Looking up…'); try { show(await C.aiAdmin({ action: 'get', email })); say(''); } catch (e) { $('#ad-user').innerHTML = ''; say(e.message, true); } };
    $('#ad-get').onclick = lookUp; $('#ad-email').onkeydown = (e) => { if (e.key === 'Enter') lookUp(); };
    $('#ad-me').onclick = () => { $('#ad-email').value = (C.user && C.user.email) || ''; lookUp(); };
    const loadList = async () => {
      try {
        const r = await C.aiAdmin({ action: 'list' });
        $('#ad-rows').innerHTML = r.users.length ? '<table class="ad-tbl"><thead><tr><th>User</th><th>Daily limit</th><th>Extra</th><th>Note</th></tr></thead><tbody>' + r.users.map((u) =>
          `<tr><td><a href="#" data-e="${esc(u.email)}">${esc(u.email)}</a></td><td>${u.daily_limit == null ? r.default_limit + ' (default)' : u.daily_limit}</td><td>${u.bonus}</td><td>${esc(u.note || '')}</td></tr>`).join('') + '</tbody></table>' : 'Nobody yet: everyone has the default ' + r.default_limit + ' checks a day.';
        $('#ad-rows').querySelectorAll('[data-e]').forEach((a) => { a.onclick = (e) => { e.preventDefault(); $('#ad-email').value = a.dataset.e; lookUp(); }; });
      } catch (e) { $('#ad-rows').textContent = e.message; }
    };
    loadList();
  }

  /* ======================= SETTINGS ======================= */
  function settings() {
    const s = SP.state.settings;
    const voices = SP.voices;
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Settings</div><h1>Settings</h1>
      <div class="card form">
        <label>Spanish accent / dialect <select id="s-dia"><option value="es-ES">Spain (es-ES)</option><option value="es-MX">Mexico (es-MX)</option><option value="es-US">US Spanish (es-US)</option><option value="es-AR">Argentina (es-AR)</option></select></label>
        <label>Voice <select id="s-voice"><option value="">Automatic (best for the accent)</option>${voices.map((v) => '<option value="' + esc(v.name) + '">' + esc(v.name + ' (' + v.lang + ')') + '</option>').join('')}</select></label>
        ${voices.length ? '' : '<div class="warn">No Spanish voice found. On Windows: Settings → Time & language → Speech → Add voices → Spanish. Microsoft Edge also has very good online Spanish voices.</div>'}
        <label>Speech speed: <b id="s-rv">${s.rate}</b><input type="range" id="s-rate" min="0.5" max="1.3" step="0.05" value="${s.rate}"></label>
        <button class="btn" id="s-test">🔊 Test voice</button>
        <label>Appearance <select id="s-theme"><option value="system">Same as my device</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
        <label class="chk"><input type="checkbox" id="s-strict" ${s.strictAccents ? 'checked' : ''}> Strict accents (an answer with a missing accent counts as wrong)</label>
        <label class="chk"><input type="checkbox" id="s-hints" ${s.accentHints !== false ? 'checked' : ''}> Accent suggestions while typing (after a, e, i, o, u, n, ? and !, a small bar offers á, ñ, ¿… : click it or press Tab)</label>
        <label class="chk"><input type="checkbox" id="s-spell" ${s.spellHints !== false ? 'checked' : ''}> Spelling suggestions while typing (after each word, a misspelt word like <i>amarilo</i> gets a bar with <i>amarillo</i>: click it or press Tab). Never shown in unit tests and exams.</label>
        <label class="chk"><input type="checkbox" id="s-free" ${s.freeNav ? 'checked' : ''}> Free navigation (unlock all units and levels)</label>
        <label>Daily goal (minutes) <input type="number" id="s-goal" min="10" max="300" value="${s.dailyGoal}"></label>
      </div>
      <div class="card" id="account-card"></div>
      <div class="card"><h2>📲 App</h2><p class="muted small">Install Camino al B2 on your phone, tablet or computer: it opens like an app, full screen, and works offline once loaded.</p>
        <div class="row"><button class="btn primary" id="s-install" hidden>⬇ Install app</button></div><p class="small" id="s-ios" hidden>On iPhone or iPad: tap <b>Share</b>, then <b>Add to Home Screen</b>.</p>
        <p class="muted small" id="s-inst-note"></p></div>
      <div class="card" id="admin-card" hidden></div>
      <div class="card"><h2>Backup</h2><p class="muted small">${SP.cloud && SP.cloud.user ? 'Your progress is synced to your account. You can still export a copy.' : 'Your progress is stored in this browser. Export it regularly, or create an account to sync it.'}</p>
        <div class="row"><button class="btn" id="s-exp">⬇ Export progress</button><label class="btn">⬆ Import<input type="file" id="s-imp" accept=".json" hidden></label><button class="btn bad" id="s-reset">Reset everything</button></div></div>`;
    SP.installUI(SP.$('#s-install'), SP.$('#s-ios')); SP.$('#s-inst-note').textContent = (matchMedia('(display-mode: standalone)').matches || navigator.standalone) ? 'You are using the installed app.' : 'No install button? Use your browser menu: “Install app” or “Add to Home screen”.';
    SP.$('#s-theme').value = window.CaminoTheme ? CaminoTheme.get() : 'system';
    SP.$('#s-dia').value = s.dialect; SP.$('#s-voice').value = s.voice;
    const upd = () => { s.dialect = SP.$('#s-dia').value; s.voice = SP.$('#s-voice').value; s.rate = +SP.$('#s-rate').value; s.strictAccents = SP.$('#s-strict').checked; s.accentHints = SP.$('#s-hints').checked; s.spellHints = SP.$('#s-spell').checked; if (window.CaminoTheme) CaminoTheme.set(SP.$('#s-theme').value); s.freeNav = SP.$('#s-free').checked; s.dailyGoal = +SP.$('#s-goal').value || 60; SP.$('#s-rv').textContent = s.rate; SP.save(); };
    main().querySelectorAll('select,input').forEach((el) => (el.onchange = upd)); SP.$('#s-rate').oninput = upd;
    SP.$('#s-test').onclick = () => SP.speak('Hola, me llamo Lucía. ¿Qué tal estás? Vamos a aprender español juntos.');
    SP.$('#s-exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(SP.state)], { type: 'application/json' })); a.download = 'camino-b2-progress-' + SP.today() + '.json'; a.click(); };
    SP.$('#s-imp').onchange = (e) => { const f = e.target.files[0]; if (!f) return; f.text().then((t) => { try { const d = JSON.parse(t); if (!d.sections) throw 0; localStorage.setItem('caminoB2.v1', t); if (SP.cloud && SP.cloud.user) localStorage.setItem('caminoB2.pendingOverwrite', '1'); location.reload(); } catch (err) { alert('That file is not a valid backup.'); } }); };
    SP.$('#s-reset').onclick = () => {
      const cloud = SP.cloud && SP.cloud.user;
      if (confirm('Delete ALL progress, test results and your vocabulary deck' + (cloud ? ', on this device AND in your account' : '') + '? This cannot be undone.')) { SP.resetAll(); SP.save(); if (cloud) SP.cloud.overwriteRemote(); go('#/'); }
    };
    if (SP.cloud) SP.cloud.renderAccount(SP.$('#account-card'));
    if (SP.cloud && SP.cloud.isAdmin) SP.cloud.isAdmin().then((ok) => { const el = SP.$('#admin-card'); if (ok && el) adminCard(el); }).catch(() => {});
  }

  /* ======================= GUIDE ======================= */
  function guide() {
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › How it works</div><article class="card lesson">${md(SP.guideText)}</article>`;
  }

  /* ======================= ROUTER ======================= */
  SP.route = function () {
    SP.stopSpeech();
    document.querySelectorAll('.lookup').forEach((x) => x.remove());
    const h = location.hash.replace(/^#\/?/, ''); const [path, q] = h.split('?'); const p = path.split('/');
    document.querySelectorAll('.topnav a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#/' + p[0]));
    try {
      if (!p[0]) dashboard();
      else if (p[0] === 'level') level(p[1]);
      else if (p[0] === 'unit') unit(p[1], p[2]);
      else if (p[0] === 'review') review(q);
      else if (p[0] === 'exam') exam(p[1]);
      else if (p[0] === 'placement') placement();
      else if (p[0] === 'reference') reference();
      else if (p[0] === 'dictionary') dictionary();
      else if (p[0] === 'stats') stats();
      else if (p[0] === 'settings') settings();
      else if (p[0] === 'guide') guide();
      else if (p[0] === 'forms' && SP.formsView) SP.formsView(decodeURIComponent(p.slice(1).join('/')), q);
      else dashboard();
    } catch (e) { console.error(e); main().innerHTML = '<div class="card"><h2>Something went wrong</h2><pre>' + esc(e.stack || e) + '</pre></div>'; }
    const due = SP.dueCards().length; const b = SP.$('#due-badge'); if (b) { b.textContent = due; b.style.display = due ? 'inline-block' : 'none'; }
  };
})();
