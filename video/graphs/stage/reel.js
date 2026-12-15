/* ==========================================================================
   Graph reel — one vocabulary graph as a 9:16 video scene.

   The graph itself is the site's (App.vocab.fan from site/assets/js/vocab.js:
   same layout, arrows and colours). This file only adds the frame around it and
   a timeline. Nothing here runs on the clock: Reel.seek(t) puts every element
   where it belongs at second t, so render.mjs can step through the frames.

     Reel.boot({ data })          load a word list in the HSK_VOCAB shape
     Reel.setup(id, opts)         build the scene for one graph → { duration, ... }
     Reel.seek(t)                 draw second t
     Reel.cover()                 draw the thumbnail
   ========================================================================== */
(function () {
  "use strict";
  const { $, $$, html } = App;

  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const prog = (t, a, d) => clamp((t - a) / d, 0, 1);          // 0 → 1 between a and a + d
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const inkEase = (x) => easeInOut(x) * 0.6 + x * 0.4;          // ink.js: quick press, steady pull, gentle lift
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  /** Wrap runs of Chinese characters so they get the Kai font. */
  const hanify = (s) => esc(s).replace(/[㐀-鿿　-〿＀-￯]+/g, (m) => `<span class="han">${m}</span>`);
  const NUM = ["〇", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

  const loadScript = (src) => new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = src; s.onload = ok; s.onerror = () => fail(new Error("Could not load " + src));
    document.body.appendChild(s);
  });
  const frame = () => new Promise((r) => requestAnimationFrame(() => r()));

  let S = null; // the current scene

  /* ---------------- boot ---------------- */
  async function boot(o) {
    await loadScript(o.data);
    await loadScript(o.renderer || "../../../site/assets/js/vocab.js");
    const VB = App.vocab;
    return { count: VB.HUBS.length, hubs: VB.HUBS.map((h) => ({ id: h.id, h: h.h, py: VB.hubPy(h), en: h.en, words: h.leaves.length })) };
  }

  /* ---------------- timing ---------------- */
  // Seconds. Tuned so a word stays on long enough to read its meaning.
  const T = {
    headIn: 0.1,        // header slides in
    inkAt: 0.35,        // the hub starts to ink
    inkMax: 2.3,        // longest the hub may take to ink
    zoom: 0.55,         // the big hub shrinks into its place in the graph
    afterInk: 0.5,
    arrow: 0.4,         // an arrow draws
    leafIn: 0.45,       // a word slides out
    capIn: 0.3,         // caption cross-fade
    allIn: 0.5,         // every word back to full strength
    noteMin: 3.4, noteMax: 6.2, noteCps: 17,   // reading time for the note
    cta: 2.6,           // the closing card
    tail: 0.25,
  };
  const wordStep = (n) => (n <= 3 ? 1.5 : n <= 6 ? 1.25 : n <= 9 ? 1.05 : 0.95);

  /* ---------------- setup ---------------- */
  async function setup(id, o) {
    const VB = App.vocab;
    const h = VB.HUB.get(id);
    if (!h) throw new Error(`No graph "${id}"`);
    o = Object.assign({ level: "HSK 2", theme: "light", url: "", cta: "", total: VB.HUBS.length }, o || {});
    document.documentElement.setAttribute("data-theme", o.theme);
    const lvNum = parseInt(String(o.level).replace(/\D+/g, ""), 10) || 0;
    const seal = (NUM[lvNum] || "") + "级";
    const n = h.leaves.length;

    // reveal order: words that start with the hub (right side) top to bottom, then the rest
    const order = [...h.right, ...h.left];
    const title = n === 1 ? (h.alt && h.alt.length ? "Another reading of" : "One word with") : h.h.length > 1 ? `${n} words built on` : `${n} words that share`;

    const root = $("#reel");
    root.className = "reel";
    root.innerHTML = `
      <div class="bg" aria-hidden="true"></div>
      <header class="r-head">
        <div class="r-brand"><span class="seal">${seal}</span><span class="r-kick">${esc(o.level)} · word graph <span class="han">词汇图</span></span></div>
        <h1 class="r-title">${title} <span class="han r-title-h">${h.h}</span></h1>
        <p class="r-sub"><span class="py">${esc(VB.hubPy(h))}</span><span class="r-dot">·</span><span class="r-sub-en">${esc(h.en)}</span></p>
      </header>
      <section class="r-graph"><div class="r-fit"></div></section>
      <section class="r-cap">
        ${order.map((w, i) => capWord(h, w, i, n, lvNum, o.level)).join("")}
        <div class="r-card r-note${(h.note || "").length > 125 ? " is-long" : ""}"><span class="r-note-k">The pattern</span><p>${hanify(h.note || h.en)}</p></div>
        <div class="r-card r-cta">
          <span class="seal">${seal}</span>
          <div><b>${esc(o.cta || `All ${o.total} ${o.level} word graphs`)}</b>${o.url ? `<span class="r-url">${esc(o.url)}</span>` : ""}</div>
        </div>
      </section>
      <div class="r-cover-tag"><span class="seal">${seal}</span><span>${esc(o.level)} vocabulary</span></div>`;

    // The fan: the graph page's rule (a straight column per side while it fits, else the ring).
    const graph = $(".r-graph", root), fit = $(".r-fit", root);
    const most = Math.max(h.left.length, h.right.length);
    const avail = graph.clientHeight - 24;
    const ring = most * 92 > avail;
    const f = VB.fan(h, { size: "lg", ring, height: avail, ink: true, links: false });
    f.classList.add("vg-nofx", "is-drawn");
    fit.appendChild(f);

    await document.fonts.ready;
    // lay out until it stops moving (the ring may pick a different size once fonts are in)
    for (let k = 0; k < 4; k++) { VB.redraw([f]); await frame(); }

    // scale the fan down if the layout came out bigger than the frame
    const gw = graph.clientWidth - 8, gh = graph.clientHeight - 8;
    const sc = Math.min(1, gw / f.offsetWidth, gh / f.offsetHeight);
    fit.style.setProperty("--fit", sc.toFixed(4));

    // geometry for the entry slide: each word comes out of the hub
    const leaves = $$(".vg-leaf", f), arrows = $$(".vg-arrow", f);
    const hubR = $(".vg-hub-ch", f).getBoundingClientRect();
    const hx = hubR.left + hubR.width / 2, hy = hubR.top + hubR.height / 2;
    const dirs = leaves.map((lf) => {
      const r = lf.getBoundingClientRect(), dx = r.left + r.width / 2 - hx, dy = r.top + r.height / 2 - hy, d = Math.hypot(dx, dy) || 1;
      return [dx / d, dy / d];
    });
    const idx = order.map((w) => leaves.findIndex((lf) => lf.dataset.w === w));

    // the hub opens big in the middle of the graph area, then settles into place
    const hubEl = $(".vg-hub", f), gr = graph.getBoundingClientRect();
    const zoom = {
      s: clamp(200 / hubR.height, 1, 3.4),
      dx: (gr.left + gr.width / 2 - hx) / sc,
      dy: (gr.top + gr.height / 2 - hy) / sc,
    };

    // the hub, inked stroke by stroke
    const cells = $$(".vg-ink-cell", f), chars = Array.from(h.h);
    const inks = cells.map((c, i) => { c.replaceChildren(); return new Ink.InkChar(c, chars[i], { shown: false, label: chars[i] }); });
    const strokes = [];
    let at = 0;
    inks.forEach((k) => (k.idx || []).forEach((i) => {
      const p = k.parts[i], d = Math.max(240, 150 + p.L * 0.62) / 1000;
      strokes.push({ k, i, p, at, d });
      at += d + 0.04;
    }));
    const raw = Math.max(0, at - 0.04);
    const sp = raw > T.inkMax ? raw / T.inkMax : 1 / 1.25;   // a touch faster than the site's speed 1
    strokes.forEach((s) => { s.at = T.inkAt + s.at / sp; s.d /= sp; });
    const inkEnd = T.inkAt + (raw ? raw / sp : 0.6);

    // timeline
    const step = wordStep(n);
    const w0 = inkEnd + T.afterInk;
    const wordsEnd = w0 + n * step;
    const allAt = wordsEnd;
    const noteRead = clamp((h.note || "").length / T.noteCps, T.noteMin, T.noteMax);
    const ctaAt = allAt + T.allIn + noteRead;
    const duration = ctaAt + T.cta + T.tail;

    S = {
      h, f, root, leaves, arrows, dirs, idx, inks, strokes, inkEnd, step, w0, allAt, ctaAt, duration, n,
      hubEl, zoom, hubPy: $(".vg-hub-py", f), head: $(".r-head", root),
      caps: $$(".r-word", root), note: $(".r-note", root), cta: $(".r-cta", root),
    };
    seek(0);
    return { id: h.id, h: h.h, words: n, duration, ring, scale: sc };
  }

  /** One caption per word: the word with the hub in red, its pinyin and meaning. */
  function capWord(h, w, i, n, lvNum, level) {
    const VB = App.vocab, e = VB.WORDS.get(w);
    const runs = VB.runs(w, h);
    const mask = runs.flatMap((r) => Array.from(r.s).map(() => r.t === "hub"));
    const word = runs.map((r) => (r.t === "hub" ? `<b>${r.s}</b>` : r.s)).join("");
    const fresh = e.l === lvNum ? `<span class="r-new"><span class="han">新</span> new in ${esc(level)}</span>` : "";
    const pos = VB.posLine(e.pos);
    return `<div class="r-card r-word">
      <span class="r-count">${i + 1}<i>/</i>${n}</span>
      <div class="r-word-main">
        <span class="py r-word-py">${VB.pyHTML(e.py, mask)}</span>
        <span class="han r-word-w">${word}</span>
      </div>
      <div class="r-word-en">${pos ? `<i>${esc(pos)}</i> ` : ""}${esc(e.en)}${fresh}</div>
    </div>`;
  }

  /* ---------------- drawing ---------------- */
  const show = (el, a, y) => {
    el.style.opacity = a.toFixed(3);
    el.style.transform = y ? `translateY(${y.toFixed(2)}px)` : "";
    el.style.visibility = a <= 0.001 ? "hidden" : "visible";
  };

  function pointAt(pts, dist) {
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (acc + seg >= dist) { const f = (dist - acc) / (seg || 1); return [pts[i - 1][0] + f * (pts[i][0] - pts[i - 1][0]), pts[i - 1][1] + f * (pts[i][1] - pts[i - 1][1])]; }
      acc += seg;
    }
    return pts[pts.length - 1];
  }

  function drawInk(t) {
    let drawing = null;
    for (const s of S.strokes) {
      const x = prog(t, s.at, s.d);
      s.k._set(s.i, x <= 0 ? 0 : x >= 1 ? 1 : inkEase(x));
      if (x > 0 && x < 1) drawing = s;
    }
    S.inks.forEach((k) => k.tip && k.tip.classList.remove("is-on"));
    if (drawing) {
      const { k, p } = drawing, e = inkEase(prog(t, drawing.at, drawing.d));
      const [x, y] = pointAt(p.pts, Math.max(0, Math.min(p.L - 100, e * p.L - 50)));
      k.tip.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      k.tip.classList.add("is-on");
    }
    // a hub without stroke data is plain text: fade it in instead
    S.inks.forEach((k) => { if (!k.d && k.svg) k.svg.style.opacity = easeOut(prog(t, T.inkAt, 0.6)).toFixed(3); });
  }

  function seek(t) {
    if (!S) return;
    const { leaves, arrows, dirs, idx, step, w0, allAt, ctaAt, n } = S;

    // header
    const hp = easeOut(prog(t, T.headIn, 0.6));
    show(S.head, hp, (1 - hp) * 18);
    const z = easeInOut(prog(t, S.inkEnd, T.zoom)), zs = S.zoom.s + (1 - S.zoom.s) * z;
    S.hubEl.style.transform = z >= 1 ? "" : `translate(${(S.zoom.dx * (1 - z)).toFixed(2)}px, ${(S.zoom.dy * (1 - z)).toFixed(2)}px) scale(${zs.toFixed(4)})`;
    show(S.hubPy, easeOut(prog(t, S.inkEnd + T.zoom * 0.6, 0.4)), 0);
    drawInk(t);

    // words, one by one; the current one is lit, earlier ones step back until all are in
    const all = easeOut(prog(t, allAt, T.allIn));
    const cur = t >= allAt ? -1 : Math.floor((t - w0) / step);
    idx.forEach((k, j) => {
      const at = w0 + j * step, lf = leaves[k], ar = arrows[k], [dx, dy] = dirs[k];
      const a = easeOut(prog(t, at, T.arrow));
      const l = easeOut(prog(t, at + 0.12, T.leafIn));
      const dim = j === cur ? 1 : 0.5 + 0.5 * all;
      lf.style.opacity = (l * dim).toFixed(3);
      lf.style.transform = `translate(${(-dx * 26 * (1 - l)).toFixed(2)}px, ${(-dy * 26 * (1 - l)).toFixed(2)}px)`;
      lf.classList.toggle("is-current", j === cur);
      if (ar) {
        ar.style.strokeDashoffset = (1 - a).toFixed(4);
        ar.classList.toggle("is-cur", j === cur);
      }
    });

    // caption: the current word, then the note, then the closing card
    S.caps.forEach((c, j) => {
      const at = w0 + j * step;
      const inA = easeOut(prog(t, at, T.capIn));
      const out = j === n - 1 ? prog(t, allAt, T.capIn) : prog(t, at + step, T.capIn);
      show(c, inA * (1 - out), (1 - inA) * 14 - out * 10);
    });
    const ni = easeOut(prog(t, allAt + 0.15, T.capIn + 0.1)), no = prog(t, ctaAt, T.capIn);
    show(S.note, ni * (1 - no), (1 - ni) * 14 - no * 10);
    const ci = easeOut(prog(t, ctaAt + 0.15, 0.45));
    show(S.cta, ci, (1 - ci) * 16);
  }

  /** The thumbnail: the whole graph under a big title. */
  function cover() {
    S.root.classList.add("is-cover");
    seek(S.allAt + T.allIn + 0.2);
    S.inks.forEach((k) => k.tip && k.tip.classList.remove("is-on"));
    [...S.caps, S.note, S.cta].forEach((c) => show(c, 0, 0));
    show(S.head, 1, 0);
    show(S.hubPy, 1, 0);
  }

  window.Reel = { boot, setup, seek, cover, get duration() { return S ? S.duration : 0; } };
})();
