/* Camino al B2 — boot: load every unit file listed in data/manifest.js and the saved session, then route */
(function () {
  'use strict';
  const SP = window.SP;
  const CFG = window.CAMINO_CONFIG || {};
  const load = (src) => new Promise((res) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { console.warn('Could not load', src); res(); }; document.body.appendChild(s); });
  const units = Promise.all((SP.manifest || []).map((f) => load('data/' + f + '.js?v=' + (CFG.build || Date.now()))));
  // The sign-in check runs in parallel with the course download; the first screen waits for both,
  // so a signed-out user never sees the course, and a signed-in user never sees the sign-in screen flash.
  const session = SP.cloud ? SP.cloud.init().catch((e) => console.warn(e)) : Promise.resolve();
  Promise.all([units, session]).then(() => {
    window.addEventListener('hashchange', () => SP.route());
    SP.route();
  });

  // Offline support + "install as an app". Not on localhost (avoids stale files while developing) unless ?sw=1.
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !/[?&]sw=1/.test(location.search);
  if ('serviceWorker' in navigator && location.protocol !== 'file:' && !local) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Service worker:', e)));
  }
})();
