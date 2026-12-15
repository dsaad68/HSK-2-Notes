/* ==========================================================================
   The bits of the site's App core (site/assets/js/app.js) that vocab.js needs.
   app.js itself also boots the router and the top bar, which a video frame
   doesn't have, so the reel loads this instead.
   ========================================================================== */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const html = (s) => { const t = document.createElement("template"); t.innerHTML = s.trim(); return t.content.firstElementChild; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const shuffle = (a) => a.slice();
  const state = { settings: {} };
  window.App = {
    views: {}, $, $$, html, sleep, shuffle,
    reduceMotion: () => false,
    cssVar: (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(),
    icon: { arrow: "" },
    speakBtn: () => "",
    onCleanup: () => {},
    alive: () => () => true,
    whenVisible: (el, fn) => fn(),
    ink: (host, ch, opts) => new window.Ink.InkChar(host, ch, opts),
    store: { state, save() {}, setting: (k, v) => (v === undefined ? state.settings[k] : (state.settings[k] = v)) },
  };
})();
