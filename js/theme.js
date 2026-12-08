/* Camino al B2 — light / dark theme. Loaded in <head> so the page never flashes the wrong colours.
   localStorage 'caminoB2.theme' = 'system' (default) | 'light' | 'dark'. Sets <html data-theme="light|dark">. */
(function () {
  'use strict';
  const KEY = 'caminoB2.theme';
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const pref = () => { try { return localStorage.getItem(KEY) || 'system'; } catch (e) { return 'system'; } };
  const resolve = (p) => (p === 'light' || p === 'dark' ? p : mq && mq.matches ? 'dark' : 'light');
  function apply() {
    const t = resolve(pref());
    document.documentElement.dataset.theme = t;
    document.documentElement.style.colorScheme = t;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === 'dark' ? '#000000' : '#ffffff';
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => { b.textContent = t === 'dark' ? '☀' : '☾'; b.title = t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'; });
  }
  window.CaminoTheme = {
    get: pref, current: () => resolve(pref()),
    set(p) { try { localStorage.setItem(KEY, p); } catch (e) { /* private mode */ } apply(); },
    toggle() { this.set(resolve(pref()) === 'dark' ? 'light' : 'dark'); },
    apply,
  };
  if (mq && mq.addEventListener) mq.addEventListener('change', () => { if (pref() === 'system') apply(); });
  apply();
  document.addEventListener('DOMContentLoaded', apply);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-theme-toggle]'); if (b) { e.preventDefault(); window.CaminoTheme.toggle(); } });
})();
