/* Camino al B2: optional cloud accounts & progress sync (Supabase).
   Without configuration (js/config.js) the app works exactly as before: progress stays in this browser. */
(function () {
  'use strict';
  const SP = window.SP; const esc = SP.esc;
  const CFG = window.CAMINO_CONFIG || {};
  const SDK_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
  const C = SP.cloud = { configured: !!(CFG.supabaseUrl && CFG.supabaseAnonKey), user: null, status: 'off', msg: '', lastSync: null };
  let client = null;

  /* ---------------- merge two progress documents without losing anything ---------------- */
  const later = (a, b) => ((a || '') >= (b || '') ? a : b);
  const LEVELS = ['A1', 'A2', 'B1', 'B2'];
  SP.mergeStates = function (local, remote) {
    if (!remote || typeof remote !== 'object' || !remote.sections) return local;
    const out = JSON.parse(JSON.stringify(local));
    const r = remote;
    out.created = [local.created, r.created].filter(Boolean).sort()[0] || local.created;
    for (const k of Object.keys(r.sections || {})) {
      const a = out.sections[k], b = r.sections[k];
      out.sections[k] = !a ? b : { best: Math.max(a.best || 0, b.best || 0), done: !!(a.done || b.done), date: later(a.date, b.date) };
    }
    for (const k of Object.keys(r.tests || {})) {
      const a = out.tests[k], b = r.tests[k];
      out.tests[k] = !a ? b : { best: Math.max(a.best || 0, b.best || 0), passed: !!(a.passed || b.passed), date: later(a.date, b.date) };
    }
    for (const k of Object.keys(r.srs || {})) {
      const a = out.srs[k], b = r.srs[k];
      if (!a) { out.srs[k] = b; continue; }
      const la = a.last || '', lb = b.last || '';
      if (lb > la || (lb === la && (b.reps || 0) > (a.reps || 0))) out.srs[k] = b;
    }
    for (const d of Object.keys(r.time || {})) out.time[d] = Math.max(out.time[d] || 0, r.time[d] || 0);
    for (const u of Object.keys(r.writing || {})) { const a = out.writing[u] || '', b = r.writing[u] || ''; out.writing[u] = b.length > a.length ? b : a; }
    const seen = new Set(); out.log = (local.log || []).concat(r.log || []).filter((x) => { const k = x.d + '|' + x.t; if (seen.has(k)) return false; seen.add(k); return true; })
      .sort((x, y) => (y.d > x.d ? 1 : y.d < x.d ? -1 : 0)).slice(0, 40);
    if (LEVELS.indexOf(r.placement) > LEVELS.indexOf(out.placement)) out.placement = r.placement;
    return out;
  };

  /* ---------------- status indicator ---------------- */
  const TITLES = { off: 'Not signed in: progress is saved on this device only', syncing: 'Syncing…', ok: 'Progress synced', error: 'Sync problem', offline: 'Offline: will sync later' };
  function setStatus(s, msg) {
    C.status = s; C.msg = msg || '';
    const el = document.getElementById('sync-status');
    if (el) { el.dataset.s = s; el.title = TITLES[s] + (msg ? ': ' + msg : ''); el.style.display = C.configured ? '' : 'none'; }
    const box = document.getElementById('acct-sync'); if (box) box.textContent = syncText();
  }
  const syncText = () => (C.status === 'ok' && C.lastSync ? 'Last synced ' + C.lastSync.toLocaleTimeString() : TITLES[C.status] + (C.msg ? ': ' + C.msg : ''));

  /* ---------------- init ---------------- */
  function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load the sync library')); document.head.appendChild(s); }); }
  // A session saved by supabase-js on this device (used when the sync library cannot load, e.g. offline)
  const storedSession = () => { try { return Object.keys(localStorage).some((k) => /^sb-.+-auth-token$/.test(k) && localStorage.getItem(k)); } catch (e) { return false; } };
  C.init = async function () {
    setStatus('off');
    if (!C.configured) return;
    try {
      if (!window.supabase) await loadScript(SDK_URL);
      client = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    } catch (e) { C.offlineSession = storedSession(); setStatus('offline', e.message); return; }
    try {
      const { data } = await client.auth.getSession(); // reads the saved session (works offline); also finishes email-link sign-ins
      C.user = data && data.session ? data.session.user : null;
    } catch (e) { C.offlineSession = storedSession(); }
    client.auth.onAuthStateChange((event, session) => {
      const wasUser = C.user && C.user.id, wasGated = C.gated();
      C.user = session ? session.user : null;
      if (C.user) C.offlineSession = false;
      if (event === 'PASSWORD_RECOVERY') { C.recovery = true; location.hash = '#/settings'; }
      if (C.user && (!wasUser || event === 'SIGNED_IN')) setTimeout(() => C.sync({ first: true }), 0);
      if (!C.user) setStatus('off');
      if (wasGated !== C.gated() || event === 'PASSWORD_RECOVERY') setTimeout(() => SP.route(), 0);
      else refreshAccountCard();
    });
    if (C.user) setTimeout(() => C.sync({ first: true }), 0);
    // remove ?code=… left by email links (PKCE) once the session is established
    if (/[?&]code=/.test(location.search)) setTimeout(() => history.replaceState(null, '', location.pathname + location.hash), 1500);
    window.addEventListener('online', () => C.user && C.sync());
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && C.dirty) C.sync(); });
  };

  /* ---------------- sign-in gate: when accounts are configured, nothing is shown until the user logs in ---------------- */
  C.gated = () => C.configured && !C.user && !C.offlineSession;
  const appRoute = SP.route;
  SP.route = function () {
    document.body.classList.remove('booting');
    if (C.gated()) { document.body.classList.add('gated'); return renderGate(); }
    const was = document.body.classList.contains('gated');
    document.body.classList.remove('gated');
    if (was) window.scrollTo(0, 0);
    return appRoute.apply(this, arguments);
  };

  function gateMessage(m) {
    if (/invalid login credentials/i.test(m)) return 'Wrong email or password.';
    if (/email not confirmed/i.test(m)) return 'Please confirm your email first: open the link we sent you.';
    if (/already registered|already exists/i.test(m)) return 'This email already has an account. Log in instead.';
    if (/rate limit|too many/i.test(m)) return 'Too many attempts. Please wait a minute and try again.';
    return friendly(m);
  }
  function renderGate() {
    const main = document.getElementById('main');
    if (main.querySelector('.gate')) return; // already showing: keep what the user typed
    main.innerHTML = `<section class="gate" aria-label="Log in">
      <div class="gate-inner">
        <div class="gate-logo" aria-hidden="true"></div>
        <h1 class="gate-title">Camino al <b>B2</b></h1>
        <p class="gate-sub">Spanish from A1 to B2</p>
        <form id="g-form" class="gate-form" novalidate>
          <input id="g-email" class="g-field" type="email" inputmode="email" placeholder="Email" autocomplete="username" aria-label="Email" required>
          <div class="g-pw"><input id="g-pw" class="g-field" type="password" placeholder="Password" autocomplete="current-password" aria-label="Password" required>
            <button type="button" class="g-eye" id="g-eye" aria-label="Show password" title="Show password">👁</button></div>
          <button class="g-btn g-login" type="submit">Log in</button>
          <button class="g-btn g-register" type="button" id="g-reg">Register</button>
          <button class="g-link" type="button" id="g-forgot">Forgot your password?</button>
          <p class="g-msg" id="g-msg" role="status" aria-live="polite"></p>
        </form>
        <div class="gate-foot">
          <button type="button" class="g-round" data-theme-toggle aria-label="Switch light/dark mode">☾</button>
          <button type="button" class="g-pill" id="g-install" hidden>⬇ Install app</button>
        </div>
        <p class="g-hint" id="g-ios" hidden>To install on iPhone or iPad: tap <b>Share</b> <span aria-hidden="true">⎙</span>, then <b>Add to Home Screen</b>.</p>
      </div></section>`;
    if (window.CaminoTheme) CaminoTheme.apply();
    const $ = (id) => main.querySelector('#' + id);
    const say = (t, kind) => { const m = $('g-msg'); m.className = 'g-msg ' + (kind || ''); m.textContent = t; };
    const busy = (on) => main.querySelectorAll('.g-btn, .g-link').forEach((b) => { b.disabled = on; });
    const creds = () => ({ email: $('g-email').value.trim(), password: $('g-pw').value });
    const redirect = location.origin + location.pathname;
    const valid = (needPw) => {
      const { email, password } = creds();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('Type your email address.', 'bad'); $('g-email').focus(); return false; }
      if (needPw && !password) { say('Type your password.', 'bad'); $('g-pw').focus(); return false; }
      return true;
    };
    $('g-eye').onclick = () => { const p = $('g-pw'), show = p.type === 'password'; p.type = show ? 'text' : 'password'; $('g-eye').setAttribute('aria-label', show ? 'Hide password' : 'Show password'); $('g-eye').classList.toggle('on', show); };
    $('g-form').onsubmit = async (e) => {
      e.preventDefault(); if (!valid(true)) return;
      busy(true); say('Logging in…');
      const { error } = await client.auth.signInWithPassword(creds());
      busy(false);
      if (error) say(gateMessage(error.message), 'bad'); // on success onAuthStateChange opens the app
    };
    $('g-reg').onclick = async () => {
      if (!valid(true)) return;
      const { email, password } = creds();
      if (password.length < 8) { say('Choose a password with at least 8 characters.', 'bad'); $('g-pw').focus(); return; }
      busy(true); say('Creating your account…');
      const { data, error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: redirect } });
      busy(false);
      if (error) return say(gateMessage(error.message), 'bad');
      if (!data.session) say('Almost done! We sent a confirmation link to ' + email + '. Open it, then log in here.', 'good');
    };
    $('g-forgot').onclick = async () => {
      if (!valid(false)) { say('Type your email above, then tap “Forgot your password?” again.', 'bad'); return; }
      busy(true); say('Sending…');
      const { error } = await client.auth.resetPasswordForEmail(creds().email, { redirectTo: redirect });
      busy(false);
      if (error) return say(gateMessage(error.message), 'bad');
      say('If an account exists for that email, a link to choose a new password is on its way.', 'good');
    };
    SP.installUI($('g-install'), $('g-ios'));
    if (window.matchMedia && matchMedia('(pointer: fine)').matches) setTimeout(() => { if (!$('g-email').value) $('g-email').focus({ preventScroll: true }); }, 50); // no auto-keyboard on phones
  }

  /* ---------------- sync ---------------- */
  let timer = null, busy = false, again = false;
  const localSave = SP.save;
  SP.save = function () { localSave(); if (C.user && !C.suspend) { C.dirty = true; if (!timer) timer = setTimeout(() => { timer = null; C.sync(); }, 45000); } };

  C.sync = async function (o) {
    o = o || {};
    if (!client || !C.user) return;
    if (busy) { again = true; return; }
    busy = true; setStatus('syncing');
    const uid = C.user.id;
    try {
      for (let attempt = 0; attempt < 4; attempt++) {
        const { data, error } = await client.from('user_progress').select('state, revision').eq('user_id', uid).maybeSingle();
        if (error) throw error;
        const remote = data && data.state && data.state.sections ? data.state : null;
        let merged;
        if (localStorage.getItem('caminoB2.pendingOverwrite')) { o.overwrite = true; localStorage.removeItem('caminoB2.pendingOverwrite'); }
        if (o.overwrite) merged = SP.state;
        else if (SP.state.owner && SP.state.owner !== uid) merged = remote || freshState(); // this device holds someone else's progress: never mix
        else merged = remote ? SP.mergeStates(SP.state, remote) : SP.state;
        merged.owner = uid;
        const changedLocally = JSON.stringify(merged) !== JSON.stringify(SP.state);
        SP.state = merged; C.suspend = true; localSave(); C.suspend = false;
        const payload = { state: merged, client_version: CFG.build || 'dev' };
        const res = data
          ? await client.from('user_progress').update(payload).eq('user_id', uid).eq('revision', data.revision).select('revision')
          : await client.from('user_progress').insert(Object.assign({ user_id: uid }, payload)).select('revision');
        if (res.error) { if (!data && res.error.code === '23505') continue; throw res.error; }
        if (res.data && res.data.length) {
          C.dirty = false; C.lastSync = new Date(); setStatus('ok');
          if (changedLocally && (o.first || o.overwrite)) rerenderSafe();
          break;
        }
        // revision changed under us (another device synced): loop → re-read, merge, retry
      }
    } catch (e) {
      setStatus(navigator.onLine === false ? 'offline' : 'error', (e && e.message) || String(e));
    }
    busy = false;
    if (again) { again = false; setTimeout(C.sync, 1500); }
  };
  function freshState() { const keep = SP.state.settings; SP.resetAll(); SP.state.settings = keep; return SP.state; }
  function rerenderSafe() {
    const r = location.hash.replace(/^#\/?/, '').split('/')[0];
    if (['', 'level', 'stats', 'settings', 'review', 'dictionary'].includes(r)) SP.route();
  }
  C.overwriteRemote = () => C.sync({ overwrite: true });

  /* ---------------- AI writing feedback (Edge Function "writing-feedback") ---------------- */
  C.feedbackAvailable = () => !!(client && C.user);
  C.requestFeedback = async function (payload) {
    if (!C.feedbackAvailable()) throw new Error('Sign in (Settings → Account) to get AI feedback.');
    const { data, error } = await client.functions.invoke('writing-feedback', { body: payload });
    if (error) {
      let m = '';
      try { const j = await error.context.json(); m = j && j.error; } catch (e) { /* not JSON */ }
      if (!m) m = /fetch|network|relay/i.test(error.message || '') ? 'Could not reach the server. Check your internet connection and try again.' : (error.message || 'AI feedback failed.');
      throw new Error(m);
    }
    return data;
  };
  C.latestFeedback = async function (unitId) {
    if (!C.feedbackAvailable()) return null;
    const { data, error } = await client.from('writing_feedback').select('feedback, submitted, created_at')
      .eq('user_id', C.user.id).eq('unit_id', unitId).eq('status', 'done').order('created_at', { ascending: false }).limit(1).maybeSingle();
    if (error) return null; // e.g. migration 001 not run yet
    return data;
  };

  /* ---------------- admin: AI-check allowances (Edge Function "ai-admin", database/002) ---------------- */
  C.isAdmin = async function () {
    if (!C.feedbackAvailable()) return false;
    const { data, error } = await client.from('app_admins').select('user_id').eq('user_id', C.user.id).maybeSingle();
    return !error && !!data;
  };
  C.aiAdmin = async function (payload) {
    if (!C.feedbackAvailable()) throw new Error('Sign in first.');
    const { data, error } = await client.functions.invoke('ai-admin', { body: payload });
    if (error) {
      let m = '';
      try { const j = await error.context.json(); m = j && j.error; } catch (e) { /* not JSON */ }
      throw new Error(m || (/fetch|network|relay/i.test(error.message || '') ? 'Could not reach the server.' : error.message || 'Request failed.'));
    }
    return data;
  };
  C.myExtraChecks = async function () { // extra AI checks an admin gave this user
    if (!C.feedbackAvailable()) return 0;
    const { data, error } = await client.from('ai_quota').select('bonus').eq('user_id', C.user.id).maybeSingle();
    return !error && data ? data.bonus : 0;
  };

  /* ---------------- account UI (rendered inside Settings) ---------------- */
  let mode = 'signin';
  const friendly = (m) => (/failed to fetch|network/i.test(m || '') ? 'Could not reach the server. Check your internet connection and try again.' : m);
  const msg = (t, kind) => { t = friendly(t); const m = document.getElementById('acct-msg'); if (m) { m.className = 'acct-msg ' + (kind || ''); m.textContent = t; } };
  function refreshAccountCard() { const el = document.getElementById('account-card'); if (el) C.renderAccount(el); }
  C.renderAccount = function (el) {
    if (!C.configured) {
      el.innerHTML = '<h2>☁ Account & sync</h2><p class="muted small">Cloud accounts are not configured on this installation, so your progress is saved in this browser only (use Backup below to move it).</p>';
      return;
    }
    if (C.user && C.recovery) {
      el.innerHTML = `<h2>☁ Choose a new password</h2><div class="form"><label>New password <input type="password" id="acct-new" autocomplete="new-password" minlength="8"></label>
        <button class="btn primary" id="acct-setpw">Save new password</button><p id="acct-msg" class="acct-msg"></p></div>`;
      el.querySelector('#acct-setpw').onclick = async () => {
        const pw = el.querySelector('#acct-new').value; if (pw.length < 8) return msg('Use at least 8 characters.', 'bad');
        const { error } = await client.auth.updateUser({ password: pw });
        if (error) return msg(error.message, 'bad');
        C.recovery = false; msg('Password updated.', 'good'); setTimeout(refreshAccountCard, 1200);
      };
      return;
    }
    if (C.user) {
      el.innerHTML = `<h2>☁ Account & sync</h2><p>Signed in as <b>${esc(C.user.email || '')}</b></p>
        <p class="muted small" id="acct-sync">${esc(syncText())}</p>
        <div class="row"><button class="btn" id="acct-sync-now">↻ Sync now</button><button class="btn" id="acct-out">Sign out</button></div>
        <label class="chk small"><input type="checkbox" id="acct-wipe" checked> When signing out, remove my progress from this device (recommended on shared computers)</label>
        <details class="small"><summary>Delete account</summary><p class="muted">This permanently deletes your account and all progress stored in the cloud. The copy in this browser is not affected.</p>
        <button class="btn bad" id="acct-del">Delete my account permanently</button></details><p id="acct-msg" class="acct-msg"></p>`;
      el.querySelector('#acct-sync-now').onclick = () => C.sync();
      el.querySelector('#acct-out').onclick = async () => {
        const wipe = el.querySelector('#acct-wipe').checked;
        if (C.dirty) await C.sync();
        await client.auth.signOut();
        if (wipe) { const keep = SP.state.settings; SP.resetAll(); SP.state.settings = keep; C.suspend = true; SP.save(); C.suspend = false; }
        SP.route();
      };
      el.querySelector('#acct-del').onclick = async () => {
        if (!confirm('Delete your account and all cloud progress permanently? This cannot be undone.')) return;
        const { error } = await client.rpc('delete_my_account');
        if (error) return msg(error.message, 'bad');
        delete SP.state.owner; C.suspend = true; SP.save(); C.suspend = false;
        await client.auth.signOut(); msg('Your account has been deleted.', 'good');
      };
      return;
    }
    el.innerHTML = `<h2>☁ Account & sync</h2><p class="muted small">Create a free account to keep your progress safe and continue on any device. Without an account, everything stays in this browser.</p>
      <div class="row acct-tabs">${[['signin', 'Sign in'], ['signup', 'Create account'], ['reset', 'Forgot password']].map(([m, t]) => '<button type="button" class="btn tiny ' + (mode === m ? 'primary' : 'ghost') + '" data-m="' + m + '">' + t + '</button>').join('')}</div>
      <form class="form" id="acct-form">
        ${mode === 'signup' ? '<label>Name (optional) <input id="acct-name" maxlength="60" autocomplete="nickname"></label>' : ''}
        <label>Email <input type="email" id="acct-email" required autocomplete="email"></label>
        ${mode !== 'reset' ? '<label>Password <input type="password" id="acct-pw" required minlength="8" autocomplete="' + (mode === 'signup' ? 'new-password' : 'current-password') + '"></label>' : ''}
        <button class="btn primary" type="submit">${mode === 'signup' ? 'Create account' : mode === 'reset' ? 'Send reset link' : 'Sign in'}</button>
        <p id="acct-msg" class="acct-msg"></p>
        ${mode === 'signup' ? '<p class="muted small">Your progress on this device will be copied into your new account. We store only your email, optional name and learning progress.</p>' : ''}
      </form>`;
    el.querySelectorAll('[data-m]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); mode = a.dataset.m; refreshAccountCard(); }));
    el.querySelector('#acct-form').onsubmit = async (e) => {
      e.preventDefault();
      const email = el.querySelector('#acct-email').value.trim();
      const pwEl = el.querySelector('#acct-pw'); const pw = pwEl ? pwEl.value : '';
      const redirect = location.origin + location.pathname;
      msg('Please wait…');
      if (mode === 'signin') {
        const { error } = await client.auth.signInWithPassword({ email, password: pw });
        if (error) return msg(error.message, 'bad');
      } else if (mode === 'signup') {
        if (pw.length < 8) return msg('Use at least 8 characters for the password.', 'bad');
        const name = (el.querySelector('#acct-name').value || '').trim();
        const { data, error } = await client.auth.signUp({ email, password: pw, options: { emailRedirectTo: redirect, data: name ? { display_name: name } : {} } });
        if (error) return msg(error.message, 'bad');
        if (!data.session) msg('Almost done: check your inbox and click the confirmation link.', 'good');
      } else {
        const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: redirect });
        if (error) return msg(error.message, 'bad');
        msg('If an account exists for that email, a reset link is on its way.', 'good');
      }
    };
  };
})();
