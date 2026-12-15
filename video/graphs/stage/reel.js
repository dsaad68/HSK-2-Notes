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
  const { $, $$ } = App;

  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const prog = (t, a, d) => clamp((t - a) / d, 0, 1);          // 0 → 1 between a and a + d
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const smooth = (x) => x * x * (3 - 2 * x);
  const inkEase = (x) => easeInOut(x) * 0.6 + x * 0.4;          // ink.js: quick press, steady pull, gentle lift
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  /** Wrap runs of Chinese characters so they get the Kai font. */
  const hanify = (s) => esc(s).replace(/[㐀-鿿　-〿＀-￯]+/g, (m) => `<span class="han">${m}</span>`);
  const PALETTES = ["paper", "night"];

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
    return { count: VB.HUBS.length, palettes: PALETTES, hubs: VB.HUBS.map((h) => ({ id: h.id, h: h.h, py: VB.hubPy(h), en: h.en, words: h.leaves.length })) };
  }

  /* ---------------- timing ---------------- */
  // Seconds. Tuned so a word stays on long enough to read its meaning.
  const T = {
    headIn: 0.1,        // title rises in
    inkAt: 0.45,        // the hub starts to ink
    inkMax: 2.3,        // longest the hub may take to ink
    zoom: 0.6,          // the big hub settles into its place in the graph
    afterInk: 0.5,
    arrow: 0.45,        // an arrow draws
    leafIn: 0.5,        // a word slides out of the hub
    panelIn: 0.5,       // the caption card appears
    swapOut: 0.2,       // caption content fades out …
    swapIn: 0.32,       // … and the next fades in, starting `swapGap` later
    swapGap: 0.14,
    morph: 0.42,        // the card's height eases to fit the new content
    allIn: 0.6,         // every word back to full strength
    noteMin: 3.6, noteMax: 6.4, noteCps: 17,   // reading time for the note
    tail: 1.0,          // a still end, room for a watermark
  };
  const wordStep = (n) => (n <= 3 ? 1.6 : n <= 6 ? 1.35 : n <= 9 ? 1.12 : 1.0);

  /* ---------------- setup ---------------- */
  async function setup(id, o) {
    const VB = App.vocab;
    const h = VB.HUB.get(id);
    if (!h) throw new Error(`No graph "${id}"`);
    o = Object.assign({ level: "HSK 2", palette: "paper", guides: false }, o || {});
    if (!PALETTES.includes(o.palette)) throw new Error(`Unknown palette "${o.palette}" (${PALETTES.join(", ")})`);
    document.documentElement.setAttribute("data-theme", o.palette === "night" ? "dark" : "light");
    document.documentElement.setAttribute("data-palette", o.palette);
    const lvNum = parseInt(String(o.level).replace(/\D+/g, ""), 10) || 0;
    const n = h.leaves.length;

    // reveal order: words that start with the hub (right side) top to bottom, then the rest
    const order = [...h.right, ...h.left];
    const lv = esc(o.level).replace(/ /g, "&nbsp;");
    const line1 = n === 1 ? `One ${lv} word` : `${n} ${lv} words`;
    const line2 = n === 1 ? "with" : h.h.length > 1 ? "built on" : "that share";

    const root = $("#reel");
    root.className = "reel";
    root.innerHTML = `
      <div class="bg" aria-hidden="true"></div>
      <header class="r-head">
        <h1 class="r-title"><span>${line1}</span> <span>${line2} <span class="han r-title-h">${h.h}</span></span></h1>
        <p class="r-sub"><span class="py">${esc(VB.hubPy(h))}</span><span class="r-sub-en">${esc(h.en)}</span></p>
      </header>
      <section class="r-graph"><div class="r-fit"></div></section>
      <section class="r-cap">
        <div class="r-panel"></div>
        ${order.map((w, i) => capWord(h, w, i, n, lvNum, o.level)).join("")}
        ${noteCard(h)}
      </section>
      ${o.guides ? `<div class="r-guides" aria-hidden="true"></div>` : ""}`;

    // The fan: the graph page's rule (a straight column per side while it fits, else the ring).
    const graph = $(".r-graph", root), fit = $(".r-fit", root);
    const most = Math.max(h.left.length, h.right.length);
    const avail = graph.clientHeight - 24;
    const ring = most * 92 > avail;
    const f = VB.fan(h, { size: "lg", ring, height: avail, ink: true, links: false });
    f.classList.add("vg-nofx", "is-drawn");
    if (most <= 2) f.classList.add("r-roomy");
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
    const allAt = w0 + n * step;
    const noteRead = clamp((h.note || "").length / T.noteCps, T.noteMin, T.noteMax);
    const duration = allAt + T.allIn + noteRead + T.tail;

    // the caption: one card whose content changes at these moments (words, then the note)
    const items = $$(".r-item", root), capH = $(".r-cap", root).clientHeight;
    // a note taller than the card's row (the safe zone ends there) steps down a size
    let tooTall = 0;
    items.forEach((it) => {
      for (const c of ["is-tight", "is-tighter"]) { if (it.offsetHeight <= capH || !it.classList.contains("r-note")) break; it.classList.add(c); }
      if (it.offsetHeight > capH + 0.5) tooTall++;
    });
    const heights = items.map((it) => it.offsetHeight);
    const swaps = items.map((_, j) => (j < n ? w0 + j * step : allAt));

    S = {
      h, f, root, leaves, arrows, dirs, idx, inks, strokes, inkEnd, step, w0, allAt, duration, n,
      hubEl, zoom, hubPy: $(".vg-hub-py", f), head: $(".r-head", root),
      panel: $(".r-panel", root), items, heights, swaps,
    };
    seek(0);
    return { id: h.id, h: h.h, words: n, duration, ring, scale: sc, tooTall };
  }

  /** One caption per word: the word with the hub in red, its pinyin and meaning. */
  function capWord(h, w, i, n, lvNum, level) {
    const VB = App.vocab, e = VB.WORDS.get(w);
    const runs = VB.runs(w, h);
    const mask = runs.flatMap((r) => Array.from(r.s).map(() => r.t === "hub"));
    const word = runs.map((r) => (r.t === "hub" ? `<b>${r.s}</b>` : r.s)).join("");
    const fresh = e.l === lvNum ? `<span class="r-new"><span class="han">新</span>new in ${esc(level)}</span>` : "";
    const pos = VB.posLine(e.pos);
    return `<div class="r-item r-word">
      ${fresh}<span class="r-count">${i + 1} / ${n}</span>
      <span class="py r-word-py">${VB.pyHTML(e.py, mask)}</span>
      <span class="han r-word-w">${word}</span>
      <span class="r-word-en">${pos ? `<i>${esc(pos)}</i>` : ""}${esc(e.en)}</span>
    </div>`;
  }

  /** The family's note: its lead ("Bag or bun") as a headline, the rest below it. */
  function noteCard(h) {
    const note = h.note || h.en, i = note.indexOf(": ");
    const lead = i > 0 && i < 64 ? note.slice(0, i) : "";
    const body = lead ? note.slice(i + 2).replace(/^[a-z]/, (c) => c.toUpperCase()) : note;
    return `<div class="r-item r-note">
      ${lead ? `<p class="r-note-lead">${hanify(lead)}</p>` : ""}
      <p class="r-note-body">${hanify(body)}</p>
    </div>`;
  }

  /* ---------------- drawing ---------------- */
  const fade = (el, a) => {
    el.style.opacity = a.toFixed(3);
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

  /** The caption card: it appears once, then only its height and content change.
      Content only fades (it never moves), so the text can't shimmer between pixels. */
  function drawCaption(t) {
    const { panel, items, heights, swaps } = S;
    let cur = -1;
    for (let j = 0; j < swaps.length; j++) if (t >= swaps[j]) cur = j;
    const pin = smooth(prog(t, swaps[0], T.panelIn));
    if (cur < 0 || pin <= 0) { fade(panel, 0); items.forEach((it) => fade(it, 0)); return; }

    const m = cur > 0 ? easeInOut(prog(t, swaps[cur], T.morph)) : 1;
    const hgt = cur > 0 ? heights[cur - 1] + (heights[cur] - heights[cur - 1]) * m : heights[cur];
    panel.style.height = hgt.toFixed(2) + "px";
    fade(panel, pin);
    panel.style.transform = `translate3d(0, ${((1 - pin) * 14).toFixed(2)}px, 0) scale(${(0.97 + 0.03 * pin).toFixed(4)})`;

    items.forEach((it, j) => {
      let a = 0;
      if (j === cur) a = smooth(prog(t, swaps[j] + (j === 0 ? 0.16 : T.swapGap), T.swapIn));
      else if (j === cur - 1) a = 1 - smooth(prog(t, swaps[cur], T.swapOut));
      fade(it, a);
    });
  }

  function seek(t) {
    if (!S) return;
    const { leaves, arrows, dirs, idx, step, w0, allAt } = S;

    // title
    const hp = easeOut(prog(t, T.headIn, 0.7));
    S.head.style.opacity = hp.toFixed(3);
    S.head.style.transform = `translate3d(0, ${((1 - hp) * 16).toFixed(2)}px, 0)`;

    // the hub: inked big, then settles into the graph
    const z = easeInOut(prog(t, S.inkEnd, T.zoom)), zs = S.zoom.s + (1 - S.zoom.s) * z;
    S.hubEl.style.transform = z >= 1 ? "" : `translate(${(S.zoom.dx * (1 - z)).toFixed(2)}px, ${(S.zoom.dy * (1 - z)).toFixed(2)}px) scale(${zs.toFixed(4)})`;
    fade(S.hubPy, easeOut(prog(t, S.inkEnd + T.zoom * 0.6, 0.4)));
    drawInk(t);

    // words, one by one; the current one is lit, earlier ones step back until all are in
    const all = smooth(prog(t, allAt, T.allIn));
    const cur = t >= allAt ? -1 : Math.floor((t - w0) / step);
    idx.forEach((k, j) => {
      const at = w0 + j * step, lf = leaves[k], ar = arrows[k], [dx, dy] = dirs[k];
      const a = easeOut(prog(t, at, T.arrow));
      const l = easeOut(prog(t, at + 0.12, T.leafIn));
      // a lit word eases back over a moment instead of dropping at once
      const lit = j === cur ? 1 : j === cur - 1 ? 1 - smooth(prog(t, w0 + (j + 1) * step, 0.35)) : 0;
      const dim = Math.max(0.5 + 0.5 * all, 0.5 + 0.5 * lit);
      lf.style.opacity = (l * dim).toFixed(3);
      lf.style.transform = `translate3d(${(-dx * 24 * (1 - l)).toFixed(2)}px, ${(-dy * 24 * (1 - l)).toFixed(2)}px, 0)`;
      lf.classList.toggle("is-current", j === cur);
      if (ar) {
        ar.style.strokeDashoffset = (1 - a).toFixed(4);
        ar.classList.toggle("is-cur", j === cur);
      }
    });

    drawCaption(t);
  }

  /** The thumbnail: the whole graph under a big title. */
  function cover() {
    S.root.classList.add("is-cover");
    seek(S.allAt + T.allIn + 0.2);
    S.inks.forEach((k) => k.tip && k.tip.classList.remove("is-on"));
    fade(S.panel, 0);
    S.items.forEach((it) => fade(it, 0));
    S.head.style.opacity = "1";
    S.head.style.transform = "";
    fade(S.hubPy, 1);
  }

  window.Reel = { boot, setup, seek, cover, get duration() { return S ? S.duration : 0; } };
})();
