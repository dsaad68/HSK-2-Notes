/* ==========================================================================
   Flashcards — the HSK 1–9 vocabulary trainer, ported from Zilense.
   The trainer is its own page (site/flashcards/) and is embedded here, so its
   styles and script stay separate from the notes.
   ========================================================================== */
(function () {
  "use strict";
  const { $, html } = App;

  App.views.flashcards = {
    section: "flashcards",
    nav: "",
    title: "Flashcards",
    sameViewTransition: false,

    render() {
      const root = html(`<div class="fc-view">
        <iframe class="fc-frame" src="flashcards/index.html?v=2" title="HSK flashcards" loading="eager"></iframe>
      </div>`);
      const frame = $(".fc-frame", root);
      // Keep the trainer on the notes' light/dark setting (same-origin only; skipped when opened from disk).
      const sync = () => {
        try { frame.contentDocument.documentElement.dataset.theme = App.isDark() ? "dark" : "light"; } catch (e) { /* cross-origin */ }
      };
      frame.addEventListener("load", sync);
      const mo = new MutationObserver(sync);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      App.onCleanup(() => mo.disconnect());
      return root;
    }
  };
})();
