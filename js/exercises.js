/* Camino al B2 — exercise runner (one item at a time, immediate feedback) */
(function () {
  'use strict';
  const SP = window.SP; const esc = SP.esc;

  const ACCENT_KEYS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'];
  function accentBar(input) {
    const bar = document.createElement('div'); bar.className = 'accents';
    ACCENT_KEYS.forEach((k) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = k; b.tabIndex = -1;
      b.onmousedown = (e) => e.preventDefault();
      b.onclick = () => {
        const el = (document.activeElement && document.activeElement.tagName === 'INPUT' && bar.parentNode.contains(document.activeElement)) ? document.activeElement : input();
        if (!el) return; const s = el.selectionStart, e2 = el.selectionEnd;
        el.value = el.value.slice(0, s) + k + el.value.slice(e2); el.focus(); el.selectionStart = el.selectionEnd = s + 1;
      };
      bar.appendChild(b);
    });
    return bar;
  }

  /* render one item; returns {check():result, focus()} where result={ok, accent, answer, given} */
  function renderItem(it, box) {
    box.innerHTML = ''; box._keys = null;
    const head = document.createElement('div'); head.className = 'ex-q'; box.appendChild(head);
    if (it.audio) {
      const pb = document.createElement('div'); pb.className = 'ex-audio';
      pb.innerHTML = '<button class="btn" data-a="n">🔊 Play</button> <button class="btn ghost" data-a="s">🐢 Slow</button>';
      pb.querySelector('[data-a=n]').onclick = () => { SP.stopSpeech(); SP.speak(it.audio); };
      pb.querySelector('[data-a=s]').onclick = () => { SP.stopSpeech(); SP.speak(it.audio, { slow: true }); };
      box.appendChild(pb); setTimeout(() => SP.speak(it.audio), 250);
    }
    if (it.type === 'fill') {
      head.innerHTML = '<div class="ex-label">Fill in the blank' + (it.blanks.length > 1 ? 's' : '') + '</div>';
      const line = document.createElement('div'); line.className = 'fill-line';
      let n = 0;
      line.innerHTML = esc(it.text).replace(/\{([^}]+)\}/g, (_, a) => { const w = Math.max(4, a.split('/')[0].length + 1); return '<input class="blank" data-i="' + (n++) + '" style="width:' + (w * 0.72 + 1) + 'em" autocomplete="off" autocapitalize="off" spellcheck="false">'; });
      box.appendChild(line);
      if (it.hint) { const h = document.createElement('div'); h.className = 'ex-hint'; h.textContent = it.hint; box.appendChild(h); }
      const inputs = () => Array.from(line.querySelectorAll('input'));
      box.appendChild(accentBar(() => inputs().find((x) => !x.value) || inputs()[0]));
      return {
        focus: () => inputs()[0] && inputs()[0].focus(),
        check: () => {
          let ok = true, accent = false;
          inputs().forEach((inp, i) => {
            const r = SP.compare(inp.value, it.blanks[i]);
            inp.classList.add(r === 'no' ? 'bad' : r === 'accent' ? 'meh' : 'good'); inp.disabled = true;
            if (r === 'no') ok = false; if (r === 'accent') accent = true;
          });
          const full = it.text.replace(/\{([^}]+)\}/g, (_, a) => a.split('/')[0]);
          return { ok, accent, answer: full, say: full };
        }
      };
    }
    if (it.type === 'mc') {
      head.innerHTML = '<div class="ex-label">' + (it.audio ? 'Listen and choose' : 'Choose the right answer') + '</div><div class="ex-prompt">' + SP.inline(it.q) + '</div>';
      const opts = document.createElement('div'); opts.className = 'mc-opts';
      const list = it.fixed ? it.options : SP.shuffle(it.options); let chosen = null;
      list.forEach((o, idx) => {
        const b = document.createElement('button'); b.className = 'mc-opt'; b.innerHTML = '<kbd>' + (idx + 1) + '</kbd> ' + SP.inline(o); b.dataset.v = o;
        b.onclick = () => { if (b.disabled) return; opts.querySelectorAll('.mc-opt').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); chosen = o; box.dispatchEvent(new CustomEvent('autocheck')); };
        opts.appendChild(b);
      });
      box.appendChild(opts);
      box._keys = (k) => { const b = opts.querySelectorAll('.mc-opt')[k - 1]; if (b) b.click(); };
      return {
        focus: () => { }, needsChoice: () => chosen === null,
        check: () => {
          opts.querySelectorAll('.mc-opt').forEach((x) => { x.disabled = true; if (x.dataset.v === it.answer) x.classList.add('good'); else if (x.dataset.v === chosen) x.classList.add('bad'); });
          return { ok: chosen === it.answer, answer: it.answer };
        }
      };
    }
    if (it.type === 'tr' || it.type === 'dict') {
      const label = it.type === 'dict' ? 'Dictation: type what you hear' : it.correct ? 'Rewrite the sentence correctly' : (it.dir === 'es-en' ? 'Translate into English' : 'Translate into Spanish');
      head.innerHTML = '<div class="ex-label">' + label + '</div>' + (it.q ? '<div class="ex-prompt">' + SP.inline(it.q) + '</div>' : '');
      const inp = document.createElement('input'); inp.className = 'free'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('autocapitalize', 'off');
      box.appendChild(inp); if (it.dir !== 'es-en') box.appendChild(accentBar(() => inp));
      return {
        focus: () => inp.focus(),
        check: () => {
          const loose = it.type === 'tr' && it.dir !== 'es-en';
          const r = SP.compare(inp.value, it.answers, loose); inp.disabled = true;
          const alt = loose && r !== 'no' && SP.compare(inp.value, it.answers, false) === 'no';
          inp.classList.add(r === 'no' ? 'bad' : r === 'accent' ? 'meh' : 'good');
          return { ok: r !== 'no', accent: r === 'accent', alt, answer: it.answers[0], say: it.dir === 'es-en' ? null : (alt ? null : it.answers[0]), override: r === 'no' };
        }
      };
    }
    if (it.type === 'order') {
      head.innerHTML = '<div class="ex-label">Put the words in order</div>' + (it.en ? '<div class="ex-prompt">“' + esc(it.en) + '”</div>' : '') +
        '<div class="ex-hint">Add the question and exclamation marks yourself where they are needed (¿ … ? / ¡ … !).</div>';
      const expected = SP.orderTokens(it.es);
      const words = expected.filter((t) => !SP.PUNCT_TOKENS.includes(t));
      const target = document.createElement('div'); target.className = 'order-target';
      const pool = document.createElement('div'); pool.className = 'order-pool';
      const punct = document.createElement('div'); punct.className = 'order-punct';
      let sh = SP.shuffle(words); if (sh.join(' ') === words.join(' ') && words.length > 1) sh = sh.reverse();
      sh.forEach((w) => {
        const c = document.createElement('button'); c.className = 'chip'; c.textContent = w;
        c.onclick = () => { if (c.disabled) return; (c.parentNode === pool ? target : pool).appendChild(c); };
        pool.appendChild(c);
      });
      punct.innerHTML = '<span class="muted small">Punctuation:</span>';
      SP.PUNCT_TOKENS.forEach((p) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'chip chip-punct'; b.textContent = p; b.title = 'Add “' + p + '”';
        b.onclick = () => {
          if (b.disabled) return;
          const c = document.createElement('button'); c.className = 'chip chip-punct placed'; c.textContent = p; c.title = 'Remove';
          c.onclick = () => { if (!c.disabled) c.remove(); };
          target.appendChild(c);
        };
        punct.appendChild(b);
      });
      box.appendChild(target); box.appendChild(pool); box.appendChild(punct);
      return {
        focus: () => { },
        check: () => {
          const given = Array.from(target.children).map((c) => c.textContent);
          box.querySelectorAll('.chip').forEach((c) => (c.disabled = true));
          const ok = given.length === expected.length && given.every((t, i) => t.toLowerCase() === expected[i].toLowerCase());
          target.classList.add(ok ? 'good' : 'bad');
          return { ok, answer: it.es, say: it.es };
        }
      };
    }
    box.textContent = 'Unknown exercise'; return { focus() { }, check: () => ({ ok: true }) };
  }

  /* runner */
  SP.runExercises = function (container, items, opts) {
    opts = opts || {};
    items = items.map(SP.parseEx);
    if (opts.shuffle) items = SP.shuffle(items);
    if (!items.length) { container.innerHTML = '<p class="muted">No exercises available here yet.</p>'; return; }
    const strict = SP.state.settings.strictAccents;
    let idx = 0, score = 0; const results = [];
    container.innerHTML = '<div class="runner"><div class="runner-top"><div class="bar"><span></span></div><div class="count"></div></div><div class="ex-box"></div><div class="feedback"></div><div class="runner-actions"><button class="btn primary" data-act="check">Check</button></div></div>';
    const box = container.querySelector('.ex-box'), fb = container.querySelector('.feedback'), act = container.querySelector('.runner-actions');
    const btn = act.querySelector('button');
    let ctl = null, checked = false;

    function show() {
      checked = false; fb.innerHTML = ''; fb.className = 'feedback';
      container.querySelector('.bar span').style.width = (idx / items.length * 100) + '%';
      container.querySelector('.count').textContent = (idx + 1) + ' / ' + items.length;
      ctl = renderItem(items[idx], box); btn.textContent = 'Check'; btn.disabled = false;
      setTimeout(() => ctl.focus(), 30);
    }
    function doCheck() {
      if (ctl.needsChoice && ctl.needsChoice()) return;
      checked = true;
      const r = ctl.check(); let ok = r.ok && !(strict && r.accent);
      const it = items[idx];
      if (ok) { score++; fb.className = 'feedback good'; fb.innerHTML = (r.alt ? '✓ Correct!' + (r.accent ? ' (watch the accents)' : '') + ' Another way to say it: <b>' + esc(r.answer) + '</b>' : r.accent ? '✓ Correct, but watch the accents: <b>' + esc(r.answer) + '</b>' : '✓ ' + SP.shuffle(['¡Muy bien!', '¡Perfecto!', '¡Correcto!', '¡Genial!', '¡Exacto!'])[0]); }
      else {
        fb.className = 'feedback bad'; fb.innerHTML = '✗ Correct answer: <b>' + esc(r.answer) + '</b>' + (r.say ? ' <button class="say" data-say="' + esc(r.say) + '">🔊</button>' : '');
        if (r.override || (r.accent && strict)) {
          const ob = document.createElement('button'); ob.className = 'btn tiny ghost'; ob.textContent = 'My answer was right too';
          ob.onclick = () => { score++; results[results.length - 1].ok = true; fb.className = 'feedback good'; fb.innerHTML = '✓ Counted as correct.'; };
          fb.appendChild(document.createTextNode(' ')); fb.appendChild(ob);
        }
      }
      if (it.en && it.type === 'fill') fb.innerHTML += '<div class="ex-trans">' + esc(it.en) + '</div>';
      if (it.why) fb.innerHTML += '<div class="ex-why">' + SP.inline(it.why) + '</div>';
      if (ok && r.say && opts.speakCorrect !== false) SP.speak(r.say);
      results.push({ ok, item: it });
      btn.textContent = idx + 1 < items.length ? 'Continue →' : 'See results';
    }
    function next() {
      idx++;
      if (idx < items.length) { show(); return; }
      const pct = Math.round(score / items.length * 100);
      container.querySelector('.bar span').style.width = '100%';
      const wrong = results.filter((r) => !r.ok);
      container.innerHTML = '<div class="result ' + (pct >= (opts.pass || 70) ? 'pass' : 'fail') + '"><div class="big">' + pct + '%</div><div>' + score + ' of ' + items.length + ' correct</div>' +
        '<p>' + (pct >= (opts.pass || 70) ? (opts.passMsg || 'Well done. This set is complete.') : 'You need ' + (opts.pass || 70) + '% to complete this set. Review and try again.') + '</p>' +
        (wrong.length ? '<details><summary>Review your mistakes (' + wrong.length + ')</summary><ul class="mistakes">' + wrong.map((w) => '<li>' + describe(w.item) + '</li>').join('') + '</ul></details>' : '') +
        '<div class="row"><button class="btn" data-act="retry">↻ Try again</button>' + (opts.nextLabel ? ' <button class="btn primary" data-act="next">' + opts.nextLabel + '</button>' : '') + '</div></div>';
      container.querySelector('[data-act=retry]').onclick = () => SP.runExercises(container, opts.regen ? opts.regen() : items, opts);
      const nb = container.querySelector('[data-act=next]'); if (nb) nb.onclick = opts.onNext;
      if (opts.onFinish) opts.onFinish(pct, results);
    }
    function describe(it) {
      if (it.type === 'fill') return esc(it.text.replace(/\{([^}]+)\}/g, (_, a) => '【' + a.split('/')[0] + '】'));
      if (it.type === 'mc') return SP.inline(it.q) + ' → <b>' + SP.inline(it.answer) + '</b>';
      if (it.type === 'tr' || it.type === 'dict') return (it.q ? SP.inline(it.q) + ' → ' : '') + '<b>' + esc(it.answers[0]) + '</b>';
      if (it.type === 'order') return '<b>' + esc(it.es) + '</b>';
      return '';
    }
    btn.onclick = () => (checked ? next() : doCheck());
    box.addEventListener('autocheck', () => { if (!checked) doCheck(); });
    container._keyHandler = (e) => {
      if (!document.body.contains(btn)) return;
      if (e.key === 'Enter') { e.preventDefault(); btn.click(); }
      else if (!checked && box._keys && /^[1-9]$/.test(e.key) && !(e.target.tagName === 'INPUT')) box._keys(+e.key);
    };
    document.removeEventListener('keydown', SP._runnerKeys || (() => { }));
    SP._runnerKeys = container._keyHandler; document.addEventListener('keydown', SP._runnerKeys);
    show();
  };
})();
