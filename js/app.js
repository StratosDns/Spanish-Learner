/* Camino al B2 — boot: load every unit file listed in data/manifest.js, then route */
(function () {
  'use strict';
  const SP = window.SP;
  const load = (src) => new Promise((res) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { console.warn('Could not load', src); res(); }; document.body.appendChild(s); });
  Promise.all((SP.manifest || []).map((f) => load('data/' + f + '.js?v=' + ((window.CAMINO_CONFIG && window.CAMINO_CONFIG.build) || Date.now())))).then(() => {
    window.addEventListener('hashchange', SP.route);
    SP.onTick = () => { const t = document.querySelector('.stat .v'); if (t && location.hash.replace(/^#\/?/, '') === '') { /* light refresh on dashboard */ } };
    SP.route();
    if (SP.cloud) SP.cloud.init();
  });
})();
