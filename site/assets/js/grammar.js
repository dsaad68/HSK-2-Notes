/* ==========================================================================
   Grammar — sentence chips, one animated visual per grammar point,
   and two question types (pick the gap, put the chunks in order).
   Uses App.expr.quiz as the quiz shell.
   ========================================================================== */
(function () {
  "use strict";
  const G = window.HSK_GRAMMAR;
  const { $, $$, html, sleep, shuffle } = App;

  const LESSONS = G.LESSONS;
  const POINTS = LESSONS.flatMap((L) => L.points.map((p, i) => Object.assign(p, { L, i })));
  const lesson = (n) => LESSONS.find((L) => L.n === +n);
  const point = (id) => POINTS.find((p) => p.id === id);

  /* ---------- tokens & chips ---------- */
  const PUNCT = /^[，。？！、：；]$/;
  function parse(s) {
    return s.split(" · ").map((t) => {
      t = t.trim();
      if (PUNCT.test(t)) return { zh: t, punct: true };
      const [zh, py, r] = t.split("|");
      return { zh, py: py || "", r: r || "" };
    });
  }
  const zhOf = (toks) => toks.map((t) => t.zh).join("");
  const chip = (t, cls) => t.punct
    ? `<span class="g-punct han">${t.zh}</span>`
    : `<span class="g-chip${cls ? " " + cls : ""}" data-r="${t.r || ""}"><span class="han">${t.zh}</span><span class="py">${t.py || ""}</span></span>`;
  /* punctuation sticks to the chip before it, so it never wraps onto its own line */
  const chips = (toks) => toks.map((t, i) => {
    const nx = toks[i + 1];
    if (t.punct) return "";
    return nx && nx.punct ? `<span class="g-nb">${chip(t)}${chip(nx)}</span>` : chip(t);
  }).join("");
  const T = (zh, py, r, cls) => chip({ zh, py, r }, cls);

  /* Show pinyin above the Chinese in a block of text, using the pinyin font. */
  function rubyfy(root) {
    $$(".han", root).forEach((h) => h.classList.add("py-font"));
    return root;
  }
  const isZh = (t) => /[一-鿿]/.test(t) && !/[a-z]/i.test(t);

  function formula(f) {
    return `<div class="g-formula${/^(not allowed|never)$/.test(f.cap || "") ? " is-no" : ""}">${f.cap ? `<span class="g-fx-cap">${f.cap}</span>` : ""}${f.parts.map(([t, r]) => `<span class="g-fx" data-r="${r}">${isZh(t) ? `<span class="han py-font">${t}</span>` : t}</span>`).join('<span class="g-fx-plus">+</span>')}</div>`;
  }


  /* A table of the words that can be a result: word, meaning, example, translation. */
  function resultTable(rows) {
    return `<div class="g-rtable" role="table" aria-label="Words used as the result">
      <div class="g-rt-row g-rt-head" role="row"><span>Result</span><span>Meaning</span><span>Example</span><span>Translation</span></div>
      ${rows.map((r) => `<div class="g-rt-row" role="row">
        <span class="g-rt-w" role="cell"><span class="han">${r.zh}</span><small>${r.py}</small></span>
        <span class="g-rt-m" role="cell">${r.en}</span>
        <span class="g-rt-ex" role="cell"><span class="g-sent is-sm">${chips(parse(r.ex))}${App.speakBtn(zhOf(parse(r.ex)))}</span></span>
        <span class="g-rt-t" role="cell">${r.tr}</span>
      </div>`).join("")}
    </div>`;
  }

  function example(ex, k) {
    const toks = parse(ex.zh);
    return `<li class="g-ex">
      <span class="g-ex-n">${k + 1}</span>
      <div class="g-ex-body">
        <div class="g-sent is-sm">${chips(toks)}${App.speakBtn(zhOf(toks))}</div>
        <p class="g-ex-en">${ex.en}${ex.tag ? ` <span class="g-ex-tag">${ex.tag}</span>` : ""}</p>
      </div>
    </li>`;
  }

  /* ---------- tiny animation helpers ---------- */
  const EASE = "cubic-bezier(.16,1,.3,1)", SPRING = "cubic-bezier(.34,1.56,.64,1)";
  const live = (el) => el.isConnected && el.ownerDocument === document && !App.reduceMotion();
  const pop = (el, d) => { if (live(el)) el.animate([{ opacity: 0, transform: "translateY(10px) scale(.86)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: d || 0, easing: SPRING, fill: "backwards" }); };
  const swapText = (el, text) => {
    if (el.textContent === text) return;
    if (!live(el)) { el.textContent = text; return; }
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" }).finished.then(() => {
      el.textContent = text;
      el.animate([{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: EASE, fill: "forwards" });
    }).catch(() => { el.textContent = text; });
  };
  /* Move a node with fn(), animating from where it was (FLIP). */
  function flip(nodes, fn, dur) {
    nodes = [].concat(nodes);
    const first = nodes.map((n) => n.getBoundingClientRect());
    fn();
    if (!nodes.length || !live(nodes[0])) return;
    nodes.forEach((n, i) => {
      const r = n.getBoundingClientRect(), f = first[i];
      const dx = f.left - r.left, dy = f.top - r.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      n.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: dur || 420, easing: EASE });
    });
  }
  /* Shared run-control for a visual: a newer play() cancels the older one. */
  function runner(el) {
    const alive = App.alive();
    let run = 0;
    return {
      start() { const my = ++run; return () => alive() && my === run && el.isConnected; },
      stop() { run++; }
    };
  }
  const wait = async (ok, ms) => { await sleep(App.reduceMotion() ? Math.min(ms, 60) : ms); return ok(); };
  const switchRow = (items, cls) => `<div class="gv-switch ${cls || ""}" role="group">${items.map((it, k) => `<button data-k="${k}">${it}</button>`).join("")}</div>`;
  const markSwitch = (el, k) => $$(".gv-switch button", el).forEach((b) => b.classList.toggle("is-on", +b.dataset.k === k));

  /* ======================================================================
     The visuals. Each returns { el, play({ onStep }), prime() }.
     ====================================================================== */
  const VIS = {};

  /* 吧 — a certainty meter: statement → 吗 → 吧 */
  VIS.ba = () => {
    const ENDS = [
      { zh: "", py: "", p: "。", x: 1, lab: "I know", en: "Chen Tianzhong is from Thailand." },
      { zh: "吗", py: "ma", p: "？", x: 0.08, lab: "No idea", en: "Is Chen Tianzhong from Thailand?" },
      { zh: "吧", py: "ba", p: "？", x: 0.74, lab: "I think so", en: "Chen Tianzhong is from Thailand, right?" }
    ];
    const el = html(`<div class="gv gv-ba">
      <div class="g-sent is-lg">${T("陈天中", "Chén Tiānzhōng")}${T("是", "shì")}${T("泰国人", "Tàiguó rén")}<span class="g-nb"><span class="g-chip gv-end" data-r="m"><span class="han"></span><span class="py"></span></span><span class="g-punct han gv-p">。</span></span></div>
      <p class="gv-en"></p>
      <div class="gv-meter" aria-hidden="true">
        <div class="gv-track"><i class="gv-fill"></i><span class="gv-dot"><b></b></span></div>
        <div class="gv-scale"><span>no idea</span><span>sure</span></div>
      </div>
      ${switchRow(["<span class=\"han\">。</span> say it", "<span class=\"han\">吗？</span> ask", "<span class=\"han\">吧？</span> guess"])}
    </div>`);
    const end = $(".gv-end", el), p = $(".gv-p", el), en = $(".gv-en", el), meter = $(".gv-meter", el), lab = $(".gv-dot b", el);
    let onStep = null;
    const set = (k) => {
      const e = ENDS[k];
      el.dataset.k = k;
      end.classList.toggle("is-in", !!e.zh);
      if (e.zh) { $(".han", end).textContent = e.zh; $(".py", end).textContent = e.py; if (k === 2 || k === 1) pop(end); }
      p.textContent = e.p;
      meter.style.setProperty("--x", e.x);
      swapText(lab, e.lab);
      swapText(en, e.en);
      markSwitch(el, k);
      onStep && onStep(k + 1);
    };
    const r = runner(el);
    $$(".gv-switch button", el).forEach((b) => b.addEventListener("click", () => { r.stop(); App.sfx.tick(); set(+b.dataset.k); }));
    return {
      el,
      prime() { onStep = null; set(0); },
      goto(s, o) { onStep = o && o.onStep; r.stop(); set(s - 1); },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        set(0); if (!(await wait(ok, 2300))) return;
        set(1); if (!(await wait(ok, 2500))) return;
        set(2);
      }
    };
  };

  /* 是……的 — a frame drops around the detail; the detail swaps; 是 drops except after 不 */
  VIS.shide = () => {
    const FOCI = [
      { zh: "昨天", py: "zuótiān", q: "When?", en: "I came to Beijing <b>yesterday</b>." },
      { zh: "坐飞机", py: "zuò fēijī", q: "How?", en: "I came to Beijing <b>by plane</b>." },
      { zh: "跟朋友", py: "gēn péngyou", q: "With whom?", en: "I came to Beijing <b>with a friend</b>." }
    ];
    const el = html(`<div class="gv gv-shide">
      <div class="g-sent is-lg">
        ${T("我", "wǒ")}
        ${T("不", "bù", "m", "gv-neg g-fold")}
        ${T("是", "shì", "m", "gv-shi g-fold")}
        <span class="g-chip gv-focus g-fold" data-r="f"><span class="gv-flag"></span><span class="han"></span><span class="py"></span></span>
        ${T("来北京", "lái Běijīng")}
        ${T("了", "le", "", "gv-le g-fold is-in")}
        <span class="g-nb">${T("的", "de", "m", "gv-de g-fold")}<span class="g-punct han">。</span></span>
      </div>
      <p class="gv-en"></p>
      <p class="gv-sub"></p>
      ${switchRow(FOCI.map((f) => f.q))}
    </div>`);
    const q = (s) => $(s, el);
    const neg = q(".gv-neg"), shi = q(".gv-shi"), focus = q(".gv-focus"), le = q(".gv-le"), de = q(".gv-de"), en = q(".gv-en"), sub = q(".gv-sub");
    const sent = q(".g-sent");
    const all = () => $$(".g-chip, .g-punct", sent);
    const fold = (node, on) => node.classList.toggle("is-in", on);
    const setFocus = (k) => {
      const f = FOCI[k];
      $(".gv-flag", focus).textContent = f.q;
      swapText($(".han", focus), f.zh); swapText($(".py", focus), f.py);
      markSwitch(el, k);
      return f;
    };
    let onStep = null;
    const step = (s) => { onStep && onStep(s); };
    const base = () => {
      flip(all(), () => { fold(neg, false); fold(shi, false); fold(focus, false); fold(de, false); fold(le, true); shi.classList.remove("is-ghost", "is-lock"); });
      en.innerHTML = "I came to Beijing."; sub.textContent = "";
      markSwitch(el, -1);
    };
    const frame = (k) => {
      const f = setFocus(k);
      flip(all(), () => { fold(le, false); fold(neg, false); fold(shi, true); fold(focus, true); fold(de, true); shi.classList.remove("is-ghost", "is-lock"); });
      en.innerHTML = f.en; sub.textContent = "";
      focus.classList.remove("is-lit"); void focus.offsetWidth; focus.classList.add("is-lit");
    };
    const r = runner(el);
    $$(".gv-switch button", el).forEach((b) => b.addEventListener("click", () => { r.stop(); App.sfx.tick(); frame(+b.dataset.k); step(3); }));
    return {
      el,
      prime() { onStep = null; base(); $(".han", focus).textContent = FOCI[0].zh; $(".py", focus).textContent = FOCI[0].py; },
      goto(s, o) {
        onStep = o && o.onStep; r.stop();
        if (s === 1) base(); else if (s === 2) frame(0); else if (s === 3) frame(1);
        else {
          frame(1);
          flip(all(), () => { fold(neg, true); shi.classList.add("is-lock"); });
          pop(neg);
          en.innerHTML = "I <b>didn't</b> come to Beijing by plane."; sub.innerHTML = "After <span class=\"han\">不</span>, <span class=\"han\">是</span> has to stay.";
        }
        step(s);
      },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        base(); step(1);
        if (!(await wait(ok, 2200))) return;
        frame(0); step(2);
        if (!(await wait(ok, 2600))) return;
        step(3);
        for (const k of [1, 2]) { frame(k); if (!(await wait(ok, 2000))) return; }
        frame(1); step(4);
        shi.classList.add("is-ghost");
        en.innerHTML = "I came to Beijing by plane."; sub.innerHTML = "<span class=\"han\">我坐飞机来北京的。</span> also works: <span class=\"han\">是</span> is optional here.";
        if (!(await wait(ok, 2800))) return;
        flip(all(), () => { fold(neg, true); shi.classList.remove("is-ghost"); shi.classList.add("is-lock"); });
        pop(neg);
        en.innerHTML = "I <b>didn't</b> come to Beijing by plane."; sub.innerHTML = "After <span class=\"han\">不</span>, <span class=\"han\">是</span> has to stay.";
      }
    };
  };

  /* 兼语句 — two arcs: object of the first verb, subject of the second */
  VIS.pivot = () => {
    const SETS = [
      { v: ["叫", "jiào"], s: ["妈妈", "māma"], p: ["孩子们", "háizimen"], v2: ["回家", "huí jiā"], en: "Mum tells <b>the children</b> to come home.", a: "tell whom?", b: "who goes home?" },
      { v: ["请", "qǐng"], s: ["我", "wǒ"], p: ["朋友", "péngyou"], v2: ["吃饭", "chī fàn"], en: "I invite <b>a friend</b> to dinner.", a: "invite whom?", b: "who eats?" },
      { v: ["让", "ràng"], s: ["老师", "lǎoshī"], p: ["我们", "wǒmen"], v2: ["说中文", "shuō Zhōngwén"], en: "The teacher has <b>us</b> speak Chinese.", a: "let whom?", b: "who speaks?" }
    ];
    const el = html(`<div class="gv gv-pivot">
      <div class="gv-arcbox">
        <svg class="gv-arcs" aria-hidden="true"><path class="arc arc-a" pathLength="1"/><path class="arc arc-b" pathLength="1"/></svg>
        <span class="gv-lab lab-a"><b>object</b><small></small></span>
        <div class="g-sent is-lg">${T("", "", "", "c-s")}${T("", "", "m", "c-v")}${T("", "", "p", "c-p")}<span class="g-nb">${T("", "", "", "c-v2")}<span class="g-punct han">。</span></span></div>
        <span class="gv-lab lab-b"><b>subject</b><small></small></span>
      </div>
      <p class="gv-en"></p>
      ${switchRow(SETS.map((s) => `<span class="han">${s.v[0]}</span> ${s.v[1]}`))}
    </div>`);
    const box = $(".gv-arcbox", el), svg = $(".gv-arcs", el);
    const C = { s: $(".c-s", el), v: $(".c-v", el), p: $(".c-p", el), v2: $(".c-v2", el) };
    const la = $(".lab-a", el), lb = $(".lab-b", el), en = $(".gv-en", el);
    const fill = (c, [zh, py]) => { $(".han", c).textContent = zh; $(".py", c).textContent = py; };
    function layout() {
      // offsets, not getBoundingClientRect: chips may be mid-animation (scaled / shifted)
      const W = box.clientWidth, H = box.clientHeight;
      if (!W) return;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const R = (c) => ({ cx: c.offsetLeft + c.offsetWidth / 2, top: c.offsetTop, bot: c.offsetTop + c.offsetHeight });
      const v = R(C.v), p = R(C.p), v2 = R(C.v2);
      const h = 40;
      $(".arc-a", svg).setAttribute("d", `M${v.cx} ${v.top - 4} C ${v.cx} ${v.top - h}, ${p.cx} ${p.top - h}, ${p.cx} ${p.top - 6}`);
      $(".arc-b", svg).setAttribute("d", `M${p.cx} ${p.bot + 4} C ${p.cx} ${p.bot + h}, ${v2.cx} ${v2.bot + h}, ${v2.cx} ${v2.bot + 6}`);
      la.style.left = `${(v.cx + p.cx) / 2}px`; la.style.top = `${v.top - h - 16}px`;
      lb.style.left = `${(p.cx + v2.cx) / 2}px`; lb.style.top = `${p.bot + h + 16}px`;
    }
    let onStep = null, cur = 0;
    const stage = (s) => {
      el.classList.toggle("s-hot", s >= 1);
      el.classList.toggle("s-a", s >= 2);
      el.classList.toggle("s-b", s >= 3);
      el.classList.toggle("s-pivot", s >= 4);
      onStep && onStep(s);
    };
    const use = (k) => {
      cur = k;
      const S = SETS[k];
      fill(C.s, S.s); fill(C.v, S.v); fill(C.p, S.p); fill(C.v2, S.v2);
      $("small", la).textContent = S.a; $("small", lb).textContent = S.b;
      en.innerHTML = S.en;
      markSwitch(el, k);
      layout();
    };
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => layout()); ro.observe(box); App.onCleanup(() => ro.disconnect()); }
    const r = runner(el);
    const redraw = () => { el.classList.remove("s-a", "s-b"); void el.offsetWidth; el.classList.add("s-a", "s-b"); };
    $$(".gv-switch button", el).forEach((b) => b.addEventListener("click", () => {
      r.stop(); App.sfx.tick(); use(+b.dataset.k); stage(4); redraw(); $$(".g-chip", el).forEach((c, i) => pop(c, i * 60));
    }));
    return {
      el,
      prime() { onStep = null; use(0); stage(0); },
      goto(s, o) { onStep = o && o.onStep; r.stop(); use(0); stage(s); requestAnimationFrame(layout); },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        use(0); stage(0); requestAnimationFrame(layout);
        if (!(await wait(ok, 300))) return;
        stage(1); if (!(await wait(ok, 1900))) return;
        stage(2); if (!(await wait(ok, 2100))) return;
        stage(3); if (!(await wait(ok, 2100))) return;
        stage(4); if (!(await wait(ok, 2400))) return;
        for (const k of [1, 2, 0]) {
          use(k); redraw(); $$(".g-chip", el).forEach((c, i) => pop(c, i * 60));
          if (!(await wait(ok, 2300))) return;
        }
      },
      layout
    };
  };

  /* 还是……吧 — two options, a reason, and the winner flies into the frame */
  VIS.haishi = () => {
    const el = html(`<div class="gv gv-haishi">
      <div class="gv-opts">
        <div class="gv-opt" data-k="0"><span class="han">走路去</span><span class="py">zǒulù qù</span><small>walk</small><i class="gv-tick">${App.icon.check}</i></div>
        <span class="gv-or">or</span>
        <div class="gv-opt" data-k="1"><span class="han">打车去</span><span class="py">dǎ chē qù</span><small>take a taxi</small><i class="gv-tick">${App.icon.check}</i></div>
      </div>
      <div class="gv-reason"><span class="han">太远了</span><span class="py">tài yuǎn le</span><small>it's too far</small></div>
      <div class="g-sent is-lg">${T("我们", "wǒmen")}${T("还是", "háishi", "m", "gv-hs")}<span class="gv-slot"><span class="gv-slot-q">？</span></span><span class="g-nb">${T("吧", "ba", "m", "gv-ba")}<span class="g-punct han">。</span></span></div>
      <p class="gv-en">&nbsp;</p>
    </div>`);
    const opts = $$(".gv-opt", el), reason = $(".gv-reason", el), slot = $(".gv-slot", el), en = $(".gv-en", el);
    let onStep = null;
    const reset = () => {
      el.classList.remove("s-1", "s-2", "s-3");
      opts.forEach((o) => o.classList.remove("is-picked", "is-out"));
      slot.replaceChildren(html(`<span class="gv-slot-q">？</span>`)); slot.classList.remove("is-full");
      en.innerHTML = "&nbsp;";
    };
    const r = runner(el);
    const land = () => {
      const from = opts[1].getBoundingClientRect();
      const c = html(T("打车去", "dǎ chē qù", "f"));
      slot.replaceChildren(c); slot.classList.add("is-full");
      if (live(c)) {
        const to = c.getBoundingClientRect();
        c.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(1.06)`, opacity: 0.4 }, { transform: "none", opacity: 1 }], { duration: 760, easing: EASE });
      }
      en.innerHTML = "Let's just <b>take a taxi</b>.";
    };
    return {
      el,
      prime() { onStep = null; reset(); },
      goto(s, o) {
        onStep = o && o.onStep; r.stop(); reset();
        el.classList.add("s-1");
        if (s === 1) opts.forEach((x, i) => pop(x, i * 120));
        if (s >= 2) { el.classList.add("s-2"); if (s === 2) pop(reason); }
        if (s >= 3) { el.classList.add("s-3"); opts[1].classList.add("is-picked"); opts[0].classList.add("is-out"); land(); }
        onStep && onStep(s);
      },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        reset(); el.classList.add("s-1"); onStep && onStep(1);
        opts.forEach((x, i) => pop(x, i * 120));
        if (!(await wait(ok, 2200))) return;
        el.classList.add("s-2"); onStep && onStep(2); pop(reason);
        if (!(await wait(ok, 1300))) return;
        opts[1].classList.add("is-picked"); opts[0].classList.add("is-out");
        if (!(await wait(ok, 1000))) return;
        el.classList.add("s-3"); onStep && onStep(3); land();
      }
    };
  };

  /* 多 — number lines: 二十多个 (21–29) and 五块多 (5.1–5.9) */
  VIS.duo = () => {
    const line = (a, b, ticks, band) => {
      const W = 300, x = (i) => 14 + (i / ticks) * (W - 28);
      let t = "";
      for (let i = 0; i <= ticks; i++) t += `<line x1="${x(i)}" x2="${x(i)}" y1="${i === 0 || i === ticks ? 22 : 26}" y2="${i === 0 || i === ticks ? 38 : 34}"/>`;
      return `<svg class="gv-line" viewBox="0 0 ${W} 56" aria-hidden="true">
        <rect class="gv-band" x="${x(1)}" y="23" width="${x(ticks - 1) - x(1)}" height="14" rx="7"/>
        <line class="gv-axis" x1="${x(0)}" x2="${x(ticks)}" y1="30" y2="30"/>
        <g class="gv-ticks">${t}</g>
        <circle class="gv-pt" cx="${x(0)}" cy="30" r="6"/>
        <text x="${x(0)}" y="52">${a}</text><text x="${x(ticks)}" y="52">${b}</text>
        <text class="gv-band-l" x="${W / 2}" y="15">${band}</text>
      </svg>`;
    };
    const el = html(`<div class="gv gv-duo">
      <div class="gv-row" data-k="0">
        <span class="gv-rule">Round ten <small>number + 多 + measure</small></span>
        ${line("20", "30", 10, "21 … 29")}
        <div class="g-sent">${T("二十", "èrshí", "n")}${T("多", "duō", "m", "gv-duo g-fold")}${T("个", "ge", "w")}${T("学生", "xuésheng")}</div>
        <p class="gv-en"><span class="a">20 students</span><span class="b">twenty-odd students</span></p>
      </div>
      <div class="gv-row" data-k="1">
        <span class="gv-rule">Other number <small>number + measure + 多</small></span>
        ${line("5", "6", 10, "5.1 … 5.9")}
        <div class="g-sent">${T("五", "wǔ", "n")}${T("块", "kuài", "w")}${T("多", "duō", "m", "gv-duo g-fold")}${T("钱", "qián")}</div>
        <p class="gv-en"><span class="a">5 kuai</span><span class="b">just over 5 kuai</span></p>
      </div>
    </div>`);
    const rows = $$(".gv-row", el);
    let onStep = null;
    const set = (row, s) => {
      row.classList.toggle("is-in", s >= 1);
      row.classList.toggle("is-more", s >= 2);
      const d = $(".gv-duo", row), chipsIn = $$(".g-chip", row);
      flip(chipsIn.filter((c) => c !== d), () => d.classList.toggle("is-in", s >= 2), 520);
      if (s >= 2) pop(d);
    };
    const r = runner(el);
    rows.forEach((row) => row.addEventListener("click", () => { r.stop(); App.sfx.tick(); set(row, row.classList.contains("is-more") ? 1 : 2); }));
    return {
      el,
      prime() { onStep = null; set(rows[0], 0); set(rows[1], 0); },
      goto(s, o) {
        onStep = o && o.onStep; r.stop();
        set(rows[0], s === 1 ? 1 : 2); set(rows[1], s >= 3 ? 2 : 0);
        onStep && onStep(s);
      },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        set(rows[0], 0); set(rows[1], 0);
        set(rows[0], 1); onStep && onStep(1);
        if (!(await wait(ok, 1900))) return;
        set(rows[0], 2); onStep && onStep(2);
        if (!(await wait(ok, 2600))) return;
        set(rows[1], 1); onStep && onStep(3);
        if (!(await wait(ok, 1400))) return;
        set(rows[1], 2);
      }
    };
  };

  /* Action as describer — Chinese and English rows, lines that cross */
  VIS.attr = () => {
    const SETS = [
      { d: ["朋友给我", "péngyou gěi wǒ"], n: ["杯子", "bēizi"], en: ["the cup", "a friend gave me"] },
      { d: ["学中文", "xué Zhōngwén"], n: ["学生", "xuésheng"], en: ["students", "who study Chinese"] },
      { d: ["他们卖", "tāmen mài"], n: ["电影票", "diànyǐngpiào"], en: ["the film tickets", "they sell"] }
    ];
    const el = html(`<div class="gv gv-attr">
      <div class="gv-lang"><span class="gv-tag">中文</span><div class="g-sent is-lg">${T("", "", "f", "c-d g-fold")}${T("的", "de", "m", "c-de g-fold")}${T("", "", "p", "c-n")}</div></div>
      <svg class="gv-cross" aria-hidden="true"><path class="arc l-n" pathLength="1"/><path class="arc l-d" pathLength="1"/></svg>
      <div class="gv-lang"><span class="gv-tag">English</span><div class="g-sent is-en"><span class="g-chip e-n" data-r="p"><span>the cup</span></span><span class="g-chip e-d g-fold" data-r="f"><span>a friend gave me</span></span></div></div>
      ${switchRow(SETS.map((s) => `<span class="han">${s.d[0]}的${s.n[0]}</span>`))}
    </div>`);
    const svg = $(".gv-cross", el);
    const D = $(".c-d", el), DE = $(".c-de", el), N = $(".c-n", el), EN = $(".e-n", el), ED = $(".e-d", el);
    function layout() {
      const sw = svg.clientWidth || svg.getBoundingClientRect().width, sh = svg.clientHeight || svg.getBoundingClientRect().height;
      if (!sw) return;
      svg.setAttribute("viewBox", `0 0 ${sw} ${sh}`);
      const X = (c) => c.offsetLeft + c.offsetWidth / 2 - svg.getBoundingClientRect().left + el.getBoundingClientRect().left;
      const y0 = 2, y1 = sh - 2, m = sh / 2;
      $(".l-n", svg).setAttribute("d", `M${X(N)} ${y0} C ${X(N)} ${m}, ${X(EN)} ${m}, ${X(EN)} ${y1}`);
      $(".l-d", svg).setAttribute("d", `M${X(D)} ${y0} C ${X(D)} ${m}, ${X(ED)} ${m}, ${X(ED)} ${y1}`);
    }
    const use = (k) => {
      const S = SETS[k];
      $(".han", D).textContent = S.d[0]; $(".py", D).textContent = S.d[1];
      $(".han", N).textContent = S.n[0]; $(".py", N).textContent = S.n[1];
      $("span", EN).textContent = S.en[0]; $("span", ED).textContent = S.en[1];
      markSwitch(el, k);
    };
    let onStep = null;
    const stage = (s) => {
      flip([D, DE, N, EN, ED], () => { [D, DE, ED].forEach((c) => c.classList.toggle("is-in", s >= 2)); }, 560);
      el.classList.toggle("s-1", s >= 1);
      el.classList.toggle("s-3", s >= 3);
      layout();
      if (s === 2) { pop(D); pop(DE, 120); pop(ED, 200); }
      onStep && onStep(s);
    };
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => layout()); ro.observe(el); App.onCleanup(() => ro.disconnect()); }
    const r = runner(el);
    $$(".gv-switch button", el).forEach((b) => b.addEventListener("click", async () => {
      r.stop(); App.sfx.tick(); el.classList.remove("s-3");
      use(+b.dataset.k); stage(3); el.classList.remove("s-3"); void el.offsetWidth; el.classList.add("s-3");
      $$(".g-chip", el).forEach((c, i) => pop(c, i * 50));
    }));
    return {
      el,
      prime() { onStep = null; use(0); stage(0); },
      goto(s, o) {
        onStep = o && o.onStep; r.stop(); use(0); el.classList.remove("s-3"); stage(s);
        if (s === 1) { pop(N); pop(EN, 80); }
      },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        use(0); stage(0);
        if (!(await wait(ok, 250))) return;
        stage(1); pop(N); pop(EN, 80);
        if (!(await wait(ok, 1900))) return;
        stage(2);
        if (!(await wait(ok, 2100))) return;
        stage(3);
        if (!(await wait(ok, 2600))) return;
        for (const k of [1, 2, 0]) {
          use(k); el.classList.remove("s-3"); layout(); void el.offsetWidth; el.classList.add("s-3");
          $$(".g-chip", el).forEach((c, i) => pop(c, i * 50));
          if (!(await wait(ok, 2400))) return;
        }
      },
      layout
    };
  };

  /* 结果补语 — the result drops in after the verb; 没 in front, 了 drops; three ways to ask */
  VIS.result = () => {
    const ME = ["我", "wǒ"], YOU = ["你", "nǐ"];
    const FORMS = [
      { lab: "action", who: ME, en: "I studied.", sub: "Just the action. Did it work out? The sentence doesn't say.", on: { le: 1 }, p: "。", step: 1 },
      { lab: "+ result", who: ME, en: "I've <b>learned</b> it.", sub: "The result goes right after the verb: <span class=\"han\">学 + 会</span>.", on: { res: 1, le: 1 }, p: "。", step: 2 },
      { lab: "没", who: ME, en: "I <b>haven't</b> learned it.", sub: "<span class=\"han\">没</span> goes before the verb, and <span class=\"han\">了</span> drops out.", on: { neg: 1, res: 1 }, p: "。", step: 3 },
      { lab: "…了吗？", who: YOU, en: "Have you learned it?", sub: "Ask 1: add <span class=\"han\">了吗</span> at the end.", on: { res: 1, le: 1, q: 1 }, q: ["吗", "ma"], p: "？", step: 4 },
      { lab: "…了没有？", who: YOU, en: "Have you learned it?", sub: "Ask 2: add <span class=\"han\">(了)没有</span> at the end.", on: { res: 1, le: 1, q: 1 }, q: ["没有", "méiyǒu"], p: "？", step: 4 },
      { lab: "学没学会？", who: YOU, en: "Have you learned it?", sub: "Ask 3: verb + <span class=\"han\">没</span> + verb + result.", on: { mid: 1, v2: 1, res: 1 }, p: "？", step: 4 }
    ];
    const el = html(`<div class="gv gv-result">
      <div class="g-sent is-lg">
        ${T("我", "wǒ", "", "c-s")}
        ${T("没", "méi", "m", "c-neg g-fold")}
        ${T("学", "xué", "", "c-v")}
        ${T("没", "méi", "m", "c-mid g-fold")}
        ${T("学", "xué", "", "c-v2 g-fold")}
        ${T("会", "huì", "f", "c-res g-fold")}
        <span class="g-nb">${T("了", "le", "", "c-le g-fold is-in")}${T("吗", "ma", "m", "c-q g-fold")}<span class="g-punct han c-p">。</span></span>
      </div>
      <p class="gv-en"></p>
      <p class="gv-sub"></p>
      ${switchRow(FORMS.map((f) => `<span class="han">${f.lab}</span>`))}
    </div>`);
    const q = (s) => $(s, el);
    const C = { s: q(".c-s"), neg: q(".c-neg"), v2: q(".c-v2"), mid: q(".c-mid"), res: q(".c-res"), le: q(".c-le"), q: q(".c-q") };
    const sent = q(".g-sent"), en = q(".gv-en"), sub = q(".gv-sub"), punct = q(".c-p");
    const all = () => $$(".g-chip, .g-punct", sent);
    let onStep = null, was = {};
    const set = (k, quiet) => {
      const f = FORMS[k];
      flip(all(), () => {
        $(".han", C.s).textContent = f.who[0]; $(".py", C.s).textContent = f.who[1];
        if (f.q) { $(".han", C.q).textContent = f.q[0]; $(".py", C.q).textContent = f.q[1]; }
        for (const key of ["neg", "mid", "v2", "res", "le", "q"]) C[key].classList.toggle("is-in", !!f.on[key]);
        punct.textContent = f.p;
      }, 460);
      en.innerHTML = f.en; sub.innerHTML = f.sub;
      markSwitch(el, k);
      if (!quiet) for (const key of ["neg", "mid", "v2", "res", "q"]) if (f.on[key] && !was[key]) pop(C[key]);
      was = f.on;
      onStep && onStep(f.step);
    };
    const r = runner(el);
    $$(".gv-switch button", el).forEach((b) => b.addEventListener("click", () => { r.stop(); App.sfx.tick(); set(+b.dataset.k); }));
    return {
      el,
      prime() { onStep = null; was = {}; set(0, true); },
      goto(s, o) { onStep = o && o.onStep; r.stop(); was = {}; set(s - 1, s === 1); },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        was = {}; set(0, true);
        if (!(await wait(ok, 2200))) return;
        set(1); if (!(await wait(ok, 2500))) return;
        set(2); if (!(await wait(ok, 2700))) return;
        set(3); if (!(await wait(ok, 2200))) return;
        set(4); if (!(await wait(ok, 2200))) return;
        set(5);
      }
    };
  };

  /* Verb reduplication — three kinds of verb, each in its own row, doubling when you tap it */
  function repRows(cls, ROWS, head) {
    const chipOf = (c) => T(c[0], c[1], c[2] || "", (c[3] || "") + (c[4] ? " g-fold" : ""));
    const el = html(`<div class="gv gv-rows ${cls}">
      ${head ? `<p class="gv-sub gv-rows-head">${head}</p>` : ""}
      ${ROWS.map((R, i) => `<div class="gv-row" data-k="${i}">
        <span class="gv-rule">${R.rule} <small class="han">${R.small}</small></span>
        <div class="g-sent">${R.chips.map(chipOf).join("")}</div>
        <p class="gv-en"><span class="a">${R.a}</span><span class="b">${R.b}</span></p>
      </div>`).join("")}
    </div>`);
    const rows = $$(".gv-row", el);
    let onStep = null;
    const level = (row) => row.classList.contains("is-more") ? 2 : row.classList.contains("is-in") ? 1 : 0;
    const set = (row, s) => {
      row.classList.toggle("is-in", s >= 1);
      row.classList.toggle("is-more", s >= 2);
      const all = $$(".g-chip", row), folds = all.filter((c) => c.classList.contains("g-fold"));
      flip(all.filter((c) => !folds.includes(c)), () => folds.forEach((c) => c.classList.toggle("is-in", s >= 2)), 520);
      if (s >= 2) folds.forEach((c, i) => pop(c, i * 90));
    };
    const r = runner(el);
    rows.forEach((row) => row.addEventListener("click", () => { r.stop(); App.sfx.tick(); set(row, row.classList.contains("is-more") ? 1 : 2); }));
    return {
      el,
      prime() { onStep = null; rows.forEach((row) => set(row, 0)); },
      goto(s, o) {
        onStep = o && o.onStep; r.stop();
        const want = [[1, 0, 0], [2, 0, 0], [2, 2, 0], [2, 2, 2]][s - 1];
        rows.forEach((row, i) => { if (level(row) !== want[i]) set(row, want[i]); });
        onStep && onStep(s);
      },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        rows.forEach((row) => set(row, 0));
        set(rows[0], 1); onStep && onStep(1);
        if (!(await wait(ok, 1900))) return;
        set(rows[0], 2); onStep && onStep(2);
        if (!(await wait(ok, 2600))) return;
        for (const [i, s] of [[1, 3], [2, 4]]) {
          set(rows[i], 1); onStep && onStep(s);
          if (!(await wait(ok, 1200))) return;
          set(rows[i], 2);
          if (!(await wait(ok, 2400))) return;
        }
      }
    };
  }

  /* 动词重叠 (1) — a short, casual try: A(一)A · ABAB · AAB */
  VIS.redup1 = () => repRows("gv-redup1", [
    { rule: "One syllable", small: "A(一)A", a: "think", b: "have a think", chips: [["想", "xiǎng"], ["一", "yi", "n", "is-opt", 1], ["想", "xiǎng", "m", "", 1]] },
    { rule: "Two syllables", small: "ABAB", a: "rest", b: "have a little rest", chips: [["休息", "xiūxi"], ["休息", "xiūxi", "m", "", 1]] },
    { rule: "Separable word", small: "AAB", a: "help", b: "lend a hand", chips: [["帮", "bāng"], ["帮", "bāng", "m", "", 1], ["忙", "máng"]] }
  ]);

  /* 动词重叠 (2) — it already happened: A了A · AB了一下 · A了AB */
  VIS.redup2 = () => repRows("gv-redup2", [
    { rule: "One syllable", small: "A了A", a: "look", b: "took a look", chips: [["看", "kàn"], ["了", "le", "m", "", 1], ["看", "kàn", "f", "", 1]] },
    { rule: "Two syllables", small: "AB了一下", a: "rest", b: "had a short rest", chips: [["休息", "xiūxi"], ["了", "le", "m", "", 1], ["一下", "yíxià", "f", "", 1]] },
    { rule: "Separable word", small: "A了AB", a: "help", b: "helped out a bit", chips: [["帮", "bāng"], ["了", "le", "m", "", 1], ["帮", "bāng", "f", "", 1], ["忙", "máng"]] }
  ], "It already happened: <span class=\"han\">了</span> goes in the middle");

  /* 过 — an experience in the past; 没 keeps 过; three ways to ask */
  VIS.guo = () => {
    const HER = ["她", "tā"], YOU = ["你", "nǐ"];
    const FORMS = [
      { lab: "action", who: HER, en: "She's going to China.", sub: "Just the verb. Nothing says it already happened.", on: {}, p: "。", bar: 0, step: 1 },
      { lab: "+ 过", who: HER, en: "She <b>has been</b> to China.", sub: "<span class=\"han\">过</span> right after the verb: it happened once, and it's over.", on: { guo: 1 }, p: "。", bar: 1, step: 2 },
      { lab: "没", who: HER, en: "She has <b>never</b> been to China.", sub: "<span class=\"han\">没</span> goes before the verb, and <span class=\"han\">过</span> stays.", on: { neg: 1, guo: 1 }, p: "。", bar: 0, step: 3 },
      { lab: "…吗？", who: YOU, en: "Have you been to China?", sub: "Ask 1: add <span class=\"han\">吗</span> at the end.", on: { guo: 1, q: 1 }, q: ["吗", "ma"], p: "？", bar: 2, step: 4 },
      { lab: "…没有？", who: YOU, en: "Have you been to China?", sub: "Ask 2: add <span class=\"han\">没有</span> at the end.", on: { guo: 1, q: 1 }, q: ["没有", "méiyǒu"], p: "？", bar: 2, step: 4 },
      { lab: "去没去过？", who: YOU, en: "Have you been to China?", sub: "Ask 3: verb + <span class=\"han\">没</span> + verb + <span class=\"han\">过</span>.", on: { mid: 1, v2: 1, guo: 1 }, p: "？", bar: 2, step: 4 }
    ];
    const el = html(`<div class="gv gv-guo" data-bar="0">
      <div class="gv-tl" aria-hidden="true"><div class="gv-tl-line"><i class="gv-tl-bar"></i><span class="gv-tl-now">now</span></div><span class="gv-tl-cap">past</span></div>
      <div class="g-sent is-lg">
        ${T("她", "tā", "", "c-s")}
        ${T("没", "méi", "f", "c-neg g-fold")}
        ${T("去", "qù", "", "c-v")}
        ${T("没", "méi", "f", "c-mid g-fold")}
        ${T("去", "qù", "", "c-v2 g-fold")}
        ${T("过", "guo", "m", "c-guo g-fold")}
        ${T("中国", "Zhōngguó", "", "c-o")}
        <span class="g-nb">${T("吗", "ma", "f", "c-q g-fold")}<span class="g-punct han c-p">。</span></span>
      </div>
      <p class="gv-en"></p>
      <p class="gv-sub"></p>
      ${switchRow(FORMS.map((f) => `<span class="han">${f.lab}</span>`))}
    </div>`);
    const q = (s) => $(s, el);
    const C = { s: q(".c-s"), neg: q(".c-neg"), mid: q(".c-mid"), v2: q(".c-v2"), guo: q(".c-guo"), q: q(".c-q") };
    const sent = q(".g-sent"), en = q(".gv-en"), sub = q(".gv-sub"), punct = q(".c-p");
    const all = () => $$(".g-chip, .g-punct", sent);
    let onStep = null, was = {};
    const set = (k, quiet) => {
      const f = FORMS[k];
      flip(all(), () => {
        $(".han", C.s).textContent = f.who[0]; $(".py", C.s).textContent = f.who[1];
        if (f.q) { $(".han", C.q).textContent = f.q[0]; $(".py", C.q).textContent = f.q[1]; }
        for (const key of ["neg", "mid", "v2", "guo", "q"]) C[key].classList.toggle("is-in", !!f.on[key]);
        punct.textContent = f.p;
      }, 460);
      el.dataset.bar = f.bar;
      en.innerHTML = f.en; sub.innerHTML = f.sub;
      markSwitch(el, k);
      if (!quiet) for (const key of ["neg", "mid", "v2", "guo", "q"]) if (f.on[key] && !was[key]) pop(C[key]);
      was = f.on;
      onStep && onStep(f.step);
    };
    const r = runner(el);
    $$(".gv-switch button", el).forEach((b) => b.addEventListener("click", () => { r.stop(); App.sfx.tick(); set(+b.dataset.k); }));
    return {
      el,
      prime() { onStep = null; was = {}; set(0, true); },
      goto(s, o) { onStep = o && o.onStep; r.stop(); was = {}; set(s - 1, s === 1); },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        was = {}; set(0, true);
        if (!(await wait(ok, 2200))) return;
        set(1); if (!(await wait(ok, 2600))) return;
        set(2); if (!(await wait(ok, 2700))) return;
        set(3); if (!(await wait(ok, 2200))) return;
        set(4); if (!(await wait(ok, 2200))) return;
        set(5);
      }
    };
  };

  /* 因为……所以…… — reason and result; the two words switch on and off */
  VIS.yinwei = () => {
    const SETS = [
      { lab: "生病", c: ["我生病了", "wǒ shēngbìng le"], e: ["今天没去上班", "jīntiān méi qù shàngbān"], p: "。", en: "I was ill, so I didn't go to work today." },
      { lab: "没穿过", c: ["没穿过", "méi chuān guo"], e: ["要试试啊", "yào shìshi a"], p: "！", en: "I've never worn it, so I want to try it on!" },
      { lab: "没去过他家", c: ["我没去过他家", "wǒ méi qù guo tā jiā"], e: ["让他来车站接我", "ràng tā lái chēzhàn jiē wǒ"], p: "。", en: "I've never been to his home, so I asked him to pick me up." }
    ];
    const el = html(`<div class="gv gv-yinwei">
      <div class="g-sent is-lg">
        ${T("因为", "yīnwèi", "m", "c-yin g-fold")}
        <span class="g-nb"><span class="g-chip c-c" data-r="f"><span class="gv-flag">reason</span><span class="han"></span><span class="py"></span></span><span class="g-punct han">，</span></span>
        ${T("所以", "suǒyǐ", "m", "c-suo g-fold")}
        <span class="g-nb"><span class="g-chip c-e" data-r="p"><span class="gv-flag">result</span><span class="han"></span><span class="py"></span></span><span class="g-punct han c-p">。</span></span>
      </div>
      <p class="gv-en"></p>
      <p class="gv-sub"></p>
      ${switchRow(SETS.map((s) => `<span class="han">${s.lab}</span>`))}
    </div>`);
    const q = (s) => $(s, el);
    const yin = q(".c-yin"), suo = q(".c-suo"), cc = q(".c-c"), ce = q(".c-e"), punct = q(".c-p"), en = q(".gv-en"), sub = q(".gv-sub"), sent = q(".g-sent");
    const all = () => $$(".g-chip, .g-punct", sent);
    let onStep = null, cur = 0;
    const fill = (c, [zh, py]) => { $(".han", c).textContent = zh; $(".py", c).textContent = py; };
    const use = (k) => { cur = k; const S = SETS[k]; fill(cc, S.c); fill(ce, S.e); punct.textContent = S.p; en.innerHTML = S.en; markSwitch(el, k); };
    const show = (a, b, text) => {
      flip(all(), () => { yin.classList.toggle("is-in", !!a); suo.classList.toggle("is-in", !!b); }, 460);
      sub.innerHTML = text || "";
    };
    const SUB = [
      "Two clauses: the reason and what came of it.",
      "<span class=\"han\">因为</span> marks the reason.",
      "<span class=\"han\">所以</span> marks the result. Together they work as a pair.",
      "Just <span class=\"han\">因为</span> is fine too. Tap a word to switch it off or on."
    ];
    const stage = (s) => {
      if (s === 1) show(0, 0, SUB[0]);
      else if (s === 2) { show(1, 0, SUB[1]); pop(yin); }
      else if (s === 3) { show(1, 1, SUB[2]); pop(suo); }
      else show(1, 0, SUB[3]);
      onStep && onStep(s);
    };
    [yin, suo].forEach((c) => { c.style.cursor = "pointer"; });
    const r = runner(el);
    const toggle = (c) => { r.stop(); App.sfx.tick(); const a = yin.classList.contains("is-in"), b = suo.classList.contains("is-in"); show(c === yin ? !a : a, c === suo ? !b : b, SUB[3]); };
    // folded chips can't be tapped, so the clauses toggle their own word
    cc.addEventListener("click", () => toggle(yin));
    ce.addEventListener("click", () => toggle(suo));
    yin.addEventListener("click", () => toggle(yin));
    suo.addEventListener("click", () => toggle(suo));
    [cc, ce].forEach((c) => { c.style.cursor = "pointer"; });
    $$(".gv-switch button", el).forEach((b) => b.addEventListener("click", () => {
      r.stop(); App.sfx.tick(); use(+b.dataset.k); show(1, 1, SUB[2]); onStep && onStep(3); $$(".g-chip", el).forEach((c, i) => pop(c, i * 60));
    }));
    return {
      el,
      prime() { onStep = null; use(0); show(0, 0, SUB[0]); },
      goto(s, o) { onStep = o && o.onStep; r.stop(); stage(s); },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        use(0); stage(1);
        if (!(await wait(ok, 2300))) return;
        stage(2); if (!(await wait(ok, 2200))) return;
        stage(3); if (!(await wait(ok, 2600))) return;
        stage(4); if (!(await wait(ok, 1800))) return;
        show(0, 1, "…or just <span class=\"han\">所以</span>.");
        if (!(await wait(ok, 2200))) return;
        for (const k of [1, 2]) { use(k); show(1, 1, SUB[2]); $$(".g-chip", el).forEach((c, i) => pop(c, i * 60)); if (!(await wait(ok, 2300))) return; }
      }
    };
  };

  /* 的 phrase — the noun is left out and 的 stands in for it */
  VIS.dephrase = () => {
    const SETS = [
      { lab: "红色的", t: "noun", d: ["红色", "hóngsè"], n: ["书包", "shūbāo"], full: "the <b>red</b> school bag", short: "the red <b>one</b>" },
      { lab: "我的", t: "pronoun", d: ["我", "wǒ"], n: ["书", "shū"], full: "<b>my</b> book", short: "<b>mine</b>" },
      { lab: "妈妈买的", t: "verb", d: ["妈妈买", "māma mǎi"], n: ["面包", "miànbāo"], full: "the bread <b>Mum bought</b>", short: "the one <b>Mum bought</b>" },
      { lab: "便宜的", t: "adjective", d: ["便宜", "piányi"], n: ["衣服", "yīfu"], full: "the <b>cheap</b> clothes", short: "the <b>cheap</b> one" }
    ];
    const el = html(`<div class="gv gv-dephrase">
      <div class="g-sent is-lg">
        <span class="g-chip c-d" data-r="f"><span class="gv-flag"></span><span class="han"></span><span class="py"></span></span>
        ${T("的", "de", "m", "c-de")}
        ${T("", "", "p", "c-n g-fold is-in")}
      </div>
      <p class="gv-en"></p>
      <p class="gv-sub"></p>
      ${switchRow(SETS.map((s) => `<span class="han">${s.lab}</span>`))}
    </div>`);
    const q = (s) => $(s, el);
    const D = q(".c-d"), N = q(".c-n"), en = q(".gv-en"), sub = q(".gv-sub"), sent = q(".g-sent");
    const all = () => $$(".g-chip", sent);
    let onStep = null, cur = 0;
    const use = (k) => {
      cur = k; const S = SETS[k];
      $(".han", D).textContent = S.d[0]; $(".py", D).textContent = S.d[1]; $(".gv-flag", D).textContent = S.t;
      $(".han", N).textContent = S.n[0]; $(".py", N).textContent = S.n[1];
      markSwitch(el, k);
    };
    const stage = (s) => {
      const S = SETS[cur], out = s >= 3;
      flip(all(), () => { N.classList.toggle("is-in", !out); N.classList.toggle("is-ghost", s === 2); }, 520);
      en.innerHTML = out ? S.short : S.full;
      sub.innerHTML = s === 2 ? "You can both see what it is, so the noun is repeating itself." : s >= 3 ? "<span class=\"han\">" + S.d[0] + "的</span> now works like a noun." : "";
      onStep && onStep(s);
    };
    const r = runner(el);
    $$(".gv-switch button", el).forEach((b) => b.addEventListener("click", () => {
      r.stop(); App.sfx.tick(); use(+b.dataset.k); stage(4); $$(".g-chip", el).forEach((c, i) => pop(c, i * 60));
    }));
    return {
      el,
      prime() { onStep = null; use(0); stage(1); },
      goto(s, o) { onStep = o && o.onStep; r.stop(); use(s === 4 ? cur : 0); stage(s); if (s === 3) pop(D); },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        use(0); stage(1);
        if (!(await wait(ok, 2100))) return;
        stage(2); if (!(await wait(ok, 2300))) return;
        stage(3); if (!(await wait(ok, 2600))) return;
        for (const k of [1, 2, 3]) {
          use(k); stage(4); $$(".g-chip", el).forEach((c, i) => pop(c, i * 60));
          if (!(await wait(ok, 2400))) return;
        }
      }
    };
  };

  /* ---- lessons 5–9 ---- */
  /* 简单趋向补语 (1) — the speaker's position decides 来 or 去 */
  VIS.qulai1 = () => formsVis("gv-qulai1", {
    all: [["who", "你", "nǐ"], ["v", "进", "jìn"], ["dir", "来", "lái", "m"], ["end", "吧", "ba"]],
    forms: [
      { lab: "进来", step: 1, on: "who v dir end", flag: { v: "verb", dir: "来 / 去" }, p: "。", en: "Come on in.", sub: "Verb first, then <span class=\"han\">来</span> or <span class=\"han\">去</span>." },
      { lab: "出来", step: 2, on: "who v dir end", set: { v: ["出", "chū"] }, flag: { dir: "toward me" }, p: "！", en: "I'm outside. <b>Come out!</b>", sub: "The speaker is outside, so coming out moves <b>toward me</b>: <span class=\"han\">来</span>." },
      { lab: "下来", step: 2, on: "who v dir end", set: { v: ["下", "xià"] }, flag: { dir: "toward me" }, p: "！", en: "I'm downstairs. <b>Come down!</b>", sub: "Coming down to where I am is <b>toward me</b>: <span class=\"han\">来</span>." },
      { lab: "下去", step: 3, on: "who v dir end", set: { v: ["下", "xià"], dir: ["去", "qù"] }, flag: { dir: "away from me" }, p: "。", en: "I'm up here. <b>Go down</b> and meet her.", sub: "Same <span class=\"han\">下</span>, but now it moves <b>away from me</b>: <span class=\"han\">去</span>." },
      { lab: "进去", step: 3, on: "who v dir end", set: { dir: ["去", "qù"] }, flag: { dir: "away from me" }, p: "！", en: "I'm staying outside. <b>Go in!</b>", sub: "Going in moves <b>away from me</b>, since I'm outside: <span class=\"han\">去</span>." },
      { lab: "拿来", step: 4, on: "who v dir end", set: { who: ["她", "tā"], v: ["拿", "ná"], end: ["一本中文书", "yì běn Zhōngwén shū"] }, flag: { end: "thing" }, p: "。", en: "She <b>brought</b> a Chinese book.", sub: "Other verbs work too: <span class=\"han\">叫 开 买 拿 请 送 要 找 走</span>." },
      { lab: "起来", step: 5, on: "who v dir end", set: { v: ["起", "qǐ"] }, flag: { dir: "special" }, p: "。", en: "<b>Get up</b>, and let the little girl sit here.", sub: "<span class=\"han\">起来</span> is special: it means getting up, or moving upward. It isn't “toward me”." }
    ]
  });
  
  /* 简单趋向补语 (2) — where the object goes */
  VIS.qulai2 = () => formsVis("gv-qulai2", {
    all: [["who", "你们", "nǐmen"], ["adv", "快", "kuài"], ["v", "进", "jìn"], ["o1", "教室", "jiàoshì", "p"], ["dir", "来", "lái", "m"], ["le", "了", "le"], ["last", "吧", "ba"]],
    forms: [
      { lab: "进教室来", step: 1, on: "who adv v o1 dir last", flag: { o1: "place" }, p: "。", en: "Come into the classroom, quick!", sub: "A <b>place</b> sits between the verb and <span class=\"han\">来</span>." },
      { lab: "进商店去", step: 1, on: "who v o1 dir last", set: { who: ["他", "tā"], o1: ["商店", "shāngdiàn"], dir: ["去", "qù"], last: ["了", "le"] }, flag: { o1: "place" }, p: "。", en: "He went into the shop.", sub: "Same with <span class=\"han\">去</span>: the place never comes after it." },
      { lab: "礼物来", step: 2, on: "who adv v o1 dir last", set: { adv: ["还", "hái"], v: ["拿", "ná"], o1: ["这么多礼物", "zhème duō lǐwù"], last: ["了", "le"] }, flag: { o1: "thing" }, p: "！", en: "You even brought all these gifts!", sub: "A <b>thing</b> can sit <b>before</b> <span class=\"han\">来</span>…" },
      { lab: "送来一本书", step: 2, on: "who adv v dir le last", set: { who: ["家月", "Jiāyuè"], adv: ["给我", "gěi wǒ"], v: ["送", "sòng"], last: ["一本书", "yì běn shū"] }, flag: { last: "thing" }, p: "。", en: "Jiayue sent me a book.", sub: "…or <b>after</b> it. Either order is fine for a thing." },
      { lab: "买回", step: 3, on: "who adv v dir le last", set: { who: ["爸爸", "bàba"], adv: ["今天", "jīntiān"], v: ["买", "mǎi"], dir: ["回", "huí"], last: ["很多水果", "hěn duō shuǐguǒ"] }, flag: { dir: "direction", last: "object" }, p: "。", en: "Dad bought lots of fruit <b>back</b>.", sub: "With <span class=\"han\">上 下 进 出 回 过</span> the object goes <b>after</b> the direction word." },
      { lab: "拿出", step: 3, on: "who v dir le last", set: { who: ["妈妈", "māma"], v: ["拿", "ná"], dir: ["出", "chū"], last: ["二十块钱", "èrshí kuài qián"] }, flag: { dir: "direction", last: "object" }, p: "。", en: "Mum took out twenty yuan.", sub: "<span class=\"han\">了</span> sits right behind the direction word." }
    ]
  });
  
  /* 都……了 — already */
  VIS.doule = () => formsVis("gv-doule", {
    all: [["who", "我", "wǒ"], ["dou", "都", "dōu", "m"], ["x", "12点", "shí'èr diǎn", "f"], ["le", "了", "le", "m"]],
    forms: [
      { lab: "12点了", step: 1, on: "x le", flag: { le: "now" }, p: "。", en: "It's twelve o'clock.", sub: "Plain <span class=\"han\">了</span>: it has become twelve. A simple statement." },
      { lab: "都12点了", step: 2, on: "dou x le", flag: { dou: "already" }, p: "！", en: "It's <b>already</b> twelve o'clock!", sub: "Wrap the time in <span class=\"han\">都 … 了</span>: it has reached that point." },
      { lab: "都8点半了", step: 3, on: "dou x le", set: { x: ["8点半", "bā diǎn bàn"] }, flag: { dou: "impatient" }, p: "！", en: "It's <b>already</b> half past eight! Still not up?", sub: "The tone is emphasis, often impatience: you'd expect it to be done by now." },
      { lab: "都去过了", step: 4, on: "who dou x le", set: { x: ["去过北京", "qù guo Běijīng"] }, flag: { dou: "already" }, p: "。", en: "I've <b>already</b> been to Beijing.", sub: "Actions fit inside the frame too: <span class=\"han\">我都去过北京了</span>." },
      { lab: "都好了", step: 4, on: "who dou x le", set: { who: ["你的病", "nǐ de bìng"], x: ["好", "hǎo"] }, flag: { dou: "already" }, p: "。", en: "Your illness is <b>already</b> better.", sub: "…and so do states: <span class=\"han\">你的病都好了</span>." }
    ]
  });

  VIS.adjredup = () => formsVis("gv-adjredup", {
    all: [
      ["pre", "我再给她买个", "wǒ zài gěi tā mǎi ge", ""],
      ["a1", "大", "dà", "f"],
      ["a2", "大", "dà", "m"],
      ["b1", "亮", "liàng", "f"],
      ["b2", "亮", "liàng", "m"],
      ["de", "的", "de", "m"],
      ["n", "生日蛋糕", "shēngrì dàngāo", "p"]
    ],
    forms: [
      { lab: "大", step: 1, on: "pre a1 de n", p: "。", en: "I'll buy her another <b>big</b> birthday cake.", sub: "One syllable: <b>A</b>." },
      { lab: "大大的", step: 2, on: "pre a1 a2 de n", flag: { a2: "AA" }, p: "。", en: "I'll buy her another nice <b>big</b> birthday cake.", sub: "Say it twice: <span class=\"han\">大 → 大大</span>. Stronger, and warmer." },
      { lab: "漂亮", step: 3, on: "pre a1 b1 de n", set: { pre: ["她是个", "tā shì ge"], a1: ["漂", "piào"], b1: ["亮", "liang"], n: ["女孩", "nǚhái"] }, flag: { a1: "A", b1: "B" }, p: "。", en: "She is a <b>pretty</b> girl.", sub: "Two syllables: <b>AB</b>." },
      { lab: "漂漂亮亮的", step: 4, on: "pre a1 a2 b1 b2 de n", set: { pre: ["她是个", "tā shì ge"], a1: ["漂", "piào"], a2: ["漂", "piào"], n: ["女孩", "nǚhái"] }, flag: { a2: "AA", b2: "BB" }, p: "。", en: "She is a lovely, <b>truly pretty</b> girl.", sub: "Double both: <span class=\"han\">漂亮 → 漂漂亮亮</span>." },
      { lab: "小小的猫", step: 5, on: "pre a1 a2 de n", set: { pre: ["这是只", "zhè shì zhī"], a1: ["小", "xiǎo"], a2: ["小", "xiǎo"], n: ["猫", "māo"] }, flag: { a2: "AA" }, p: "。", en: "What a <b>tiny</b> cat, so sweet!", sub: "Doubling often carries <b>fondness</b>: you like what you describe." }
    ]
  });
  
  VIS.shenmede = () => formsVis("gv-shenmede", {
    all: [
      ["pre", "桌子上有", "zhuōzi shang yǒu", ""],
      ["i1", "电脑", "diànnǎo", "p"],
      ["i2", "杯子", "bēizi", "p"],
      ["i3", "书", "shū", "p"],
      ["he", "和", "hé", ""],
      ["i4", "画笔", "huàbǐ", "p"],
      ["sm", "什么的", "shénme de", "m"]
    ],
    forms: [
      { lab: "a few things", step: 1, on: "pre i1 i2 i3 sm", set: { sm: ["……", ""] }, ghost: "sm", p: "。", en: "On the table: a computer, a cup, a book…", sub: "Name a few things. There are more, but you don't list them all." },
      { lab: "什么的", step: 2, on: "pre i1 i2 i3 sm", flag: { sm: "and so on" }, p: "。", en: "On the table: a computer, a cup, a book <b>and so on</b>.", sub: "Close the list with <span class=\"han\">什么的</span>: it covers the rest." },
      { lab: "和", step: 3, on: "pre i1 i2 i3 he i4 sm", flag: { sm: "and so on" }, p: "。", en: "On the table: a computer, a cup, a book and a paintbrush, <b>and so on</b>.", sub: "Join the last two with <span class=\"han\">和</span> if you like. <span class=\"han\">什么的</span> still comes last." },
      { lab: "她拿来了", step: 4, on: "pre i1 i2 he i4 sm", set: { pre: ["她拿来了一些", "tā nálái le yìxiē"], i1: ["水", "shuǐ"], i2: ["面包", "miànbāo"], i4: ["苹果", "píngguǒ"] }, flag: { sm: "and so on" }, p: "。", en: "She brought some water, bread, apples <b>and so on</b>.", sub: "Any list works. The items change, the ending doesn't." }
    ]
  });
  
  VIS.dede = () => formsVis("gv-dede", {
    all: [
      ["s", "老师", "lǎoshī", "p"],
      ["a1", "早", "zǎo", "f"],
      ["a2", "早", "zǎo", "f"],
      ["b1", "兴", "xìng", "f"],
      ["b2", "兴", "xìng", "f"],
      ["de", "地", "de", "m"],
      ["v", "到了教室", "dàole jiàoshì", ""]
    ],
    forms: [
      { lab: "到教室", step: 1, on: "s v", p: "。", en: "The teacher got to the classroom.", sub: "A plain action." },
      { lab: "早早地", step: 2, on: "s a1 a2 de v", flag: { a1: "how?" }, p: "。", en: "The teacher got to the classroom <b>early</b>.", sub: "A word that tells <b>how</b> goes before the verb, and <span class=\"han\">地</span> links them." },
      { lab: "很快地", step: 3, on: "s a1 de v", set: { s: ["爸爸", "bàba"], a1: ["很快", "hěn kuài"], v: ["吃完早饭", "chīwán zǎofàn"] }, flag: { a1: "how?" }, p: "。", en: "Dad finished breakfast <b>quickly</b>.", sub: "Not only doubled words: <span class=\"han\">很快</span> + <span class=\"han\">地</span> works too." },
      { lab: "高高兴兴地", step: 4, on: "s a1 a2 b1 b2 de v", set: { s: ["我们", "wǒmen"], a1: ["高", "gāo"], a2: ["高", "gāo"], v: ["玩", "wán"] }, flag: { a1: "how?" }, p: "。", en: "We play <b>happily</b>.", sub: "Two syllables: <span class=\"han\">高兴 → 高高兴兴</span>, then <span class=\"han\">地</span>." },
      { lab: "地 or 的", step: 5, on: "a1 a2 b1 b2 de v", set: { a1: ["高", "gāo"], a2: ["高", "gāo"], de: ["的", "de"], v: ["孩子", "háizi"] }, flag: { de: "before a noun" }, p: "。", en: "A <b>happy</b> child.", sub: "Before a noun it is <span class=\"han\">的</span>. Before a verb it is <span class=\"han\">地</span>." }
    ]
  });

  /* 一……就…… — two actions get framed; the subject goes once or twice */
  VIS.yijiu = () => formsVis("gv-yijiu", {
    all: [
      ["s1", "他", "tā"],
      ["yi", "一", "yī", "m"],
      ["a", "回家", "huíjiā"],
      ["s2", "他", "tā", "p", "is-jade"],
      ["jiu", "就", "jiù", "m"],
      ["b", "看电视", "kàn diànshì"]
    ],
    forms: [
      { lab: "two actions", step: 1, on: "s1 a b", flag: { a: "1st action", b: "2nd action" }, p: "。",
        en: "He gets home, then he watches TV.", sub: "Two actions, one after the other." },
      { lab: "一……就……", step: 2, on: "s1 yi a jiu b", flag: { yi: "as soon as", jiu: "then" }, p: "。",
        en: "<b>As soon as</b> he gets home, he <b>then</b> watches TV.", sub: "<span class=\"han\">一</span> goes before the first action, <span class=\"han\">就</span> before the second." },
      { lab: "subject, 一, 就", step: 3, on: "s1 yi a jiu b", flag: { s1: "subject" }, p: "。",
        en: "He watches TV as soon as he gets home.", sub: "Same subject: say it once, before <span class=\"han\">一</span>…" },
      { lab: "一, subject, 就", step: 3, on: "yi a s2 jiu b", flag: { s2: "subject" }, p: "。",
        en: "As soon as he gets home, he watches TV.", sub: "…or before <span class=\"han\">就</span>. Not both." },
      { lab: "two subjects", step: 4, on: "s1 yi a s2 jiu b", flag: { s1: "subject 1", s2: "subject 2" }, p: "。",
        set: { s1: ["我", "wǒ"], a: ["到家", "dào jiā"], s2: ["妈妈", "māma"], b: ["打来电话了", "dǎlái diànhuà le"] },
        en: "As soon as <b>I</b> got home, <b>Mum</b> called.", sub: "Different subjects: each one goes before its own word." },
      { lab: "一到星期六……", step: 4, on: "yi a s2 jiu b", flag: { s2: "who" }, p: "。",
        set: { a: ["到星期六", "dào xīngqīliù"], s2: ["陈天中", "Chén Tiānzhōng"], b: ["跟同学去打篮球", "gēn tóngxué qù dǎ lánqiú"] },
        en: "As soon as Saturday comes, Chen Tianzhong plays basketball with his classmates.", sub: "The first clause can leave its subject out when it's a time." }
    ]
  });
  
  /* 状态补语 (1) — verb + 得 + adjective phrase, 不, and three ways to ask */
  VIS.zhuang1 = () => formsVis("gv-zhuang1", {
    all: [
      ["s", "他", "tā"],
      ["v", "跑", "pǎo"],
      ["de", "得", "de", "m"],
      ["neg", "不", "bù", "f"],
      ["adj", "快", "kuài"],
      ["mid", "不", "bù", "f"],
      ["end", "快", "kuài", "f"]
    ],
    forms: [
      { lab: "跑得快", step: 1, on: "s v de end", flag: { v: "action", end: "how it goes" }, p: "。",
        en: "He runs <b>fast</b>.", sub: "Verb + <span class=\"han\">得</span> + how the action goes." },
      { lab: "跑得不快", step: 2, on: "s v de neg end", flag: { neg: "negative" }, p: "。",
        en: "He doesn't run fast.", sub: "<span class=\"han\">不</span> goes right before the adjective. The verb stays as it is." },
      { lab: "……吗？", step: 3, on: "s v de adj end", set: { end: ["吗", "ma"] }, flag: { end: "ask 1" }, p: "？",
        en: "Does he run fast?", sub: "Ask 1: add <span class=\"han\">吗</span> at the end." },
      { lab: "早不早？", step: 3, on: "s v de adj mid end", set: { v: ["来", "lái"], adj: ["早", "zǎo"], mid: ["不", "bù"], end: ["早", "zǎo"] }, flag: { end: "ask 2" }, p: "？",
        en: "Did he come early?", sub: "Ask 2: adjective + <span class=\"han\">不</span> + adjective." },
      { lab: "怎么样？", step: 3, on: "s v de end", set: { s: ["他们", "tāmen"], v: ["玩", "wán"], end: ["怎么样", "zěnmeyàng"] }, flag: { end: "ask 3" }, p: "？",
        en: "How did they get on?", sub: "Ask 3: verb + <span class=\"han\">得</span> + <span class=\"han\">怎么样</span>." }
    ]
  });
  
  /* 状态补语 (2) — a verb with an object repeats, or the object goes first */
  VIS.zhuang2 = () => formsVis("gv-zhuang2", {
    all: [
      ["s", "他", "tā"],
      ["o1", "篮球", "lánqiú", "p"],
      ["v1", "打篮球", "dǎ lánqiú"],
      ["v2", "打", "dǎ", "f"],
      ["de", "得", "de", "m"],
      ["end", "很好", "hěn hǎo", "f"]
    ],
    forms: [
      { lab: "verb + object", step: 1, on: "s v1 de end", ghost: "de", flag: { v1: "verb + object" }, p: "。",
        en: "✗ He plays basketball <b>de</b> very well.", sub: "<span class=\"han\">得</span> must sit right after a verb, and here it comes after an object." },
      { lab: "repeat the verb", step: 2, on: "s v1 v2 de end", flag: { v2: "verb again" }, p: "。",
        en: "He plays basketball very well.", sub: "Say the verb a second time, then <span class=\"han\">得</span>." },
      { lab: "object first", step: 3, on: "s o1 v2 de end", flag: { o1: "object first" }, p: "。",
        en: "He plays basketball very well.", sub: "Or move the object in front. The verb is then said once." },
      { lab: "怎么样？", step: 3, on: "s o1 v2 de end", set: { s: ["你", "nǐ"], end: ["怎么样", "zěnmeyàng"] }, flag: { o1: "object first" }, p: "？",
        en: "How well do you play basketball?", sub: "It works the same way in a question." },
      { lab: "游泳游得……", step: 4, on: "s v1 v2 de end", set: { s: ["我", "wǒ"], v1: ["游泳", "yóuyǒng"], v2: ["游", "yóu"], end: ["不快", "bù kuài"] }, flag: { v2: "repeat 游" }, p: "。",
        en: "I don't swim fast.", sub: "<span class=\"han\">游泳</span> is a separable word: repeat the verb part <span class=\"han\">游</span> before <span class=\"han\">得</span>." },
      { lab: "写汉字写得……", step: 4, on: "s v1 v2 de end", set: { s: ["白家月", "Bái Jiāyuè"], v1: ["写汉字", "xiě Hànzì"], v2: ["写", "xiě"], end: ["很好看", "hěn hǎokàn"] }, flag: { v2: "verb again" }, p: "。",
        en: "Bai Jiayue writes characters beautifully.", sub: "Same move with any verb + object." }
    ]
  });

  /* 比 (1) — A 比 B + adjective */
  VIS.bi1 = () => formsVis("gv-bi1", {
    all: [
      ["a", "今天", "jīntiān", "p", "", "A"],
      ["bi", "比", "bǐ", "m", "", "than"],
      ["b", "昨天", "zuótiān", "p", "is-jade", "B"],
      ["adj", "冷", "lěng", "f"]
    ],
    forms: [
      { lab: "今天冷", step: 1, on: "a adj", p: "。", en: "It's cold today.", sub: "One thing, one quality. Nothing is compared yet." },
      { lab: "今天比昨天冷", step: 2, on: "a bi b adj", p: "。", en: "Today is <b>colder than</b> yesterday.", sub: "<span class=\"han\">比</span> sits between A and B. The adjective goes last." },
      { lab: "踢足球比打篮球有意思", step: 3, on: "a bi b adj", p: "。", set: { a: ["踢足球", "tī zúqiú"], b: ["打篮球", "dǎ lánqiú"], adj: ["有意思", "yǒu yìsi"] }, en: "Playing football is <b>more fun than</b> playing basketball.", sub: "The adjective can be a short phrase, like <span class=\"han\">有意思</span>." },
      { lab: "左边的比右边的好看", step: 4, on: "a bi b adj", p: "。", set: { a: ["左边的", "zuǒbian de"], b: ["右边的", "yòubian de"], adj: ["好看", "hǎokàn"] }, en: "The one on the left looks <b>nicer than</b> the one on the right.", sub: "A and B can be any two things you can compare." },
      { lab: "饺子比包子好吃", step: 4, on: "a bi b adj", p: "。", set: { a: ["饺子", "jiǎozi"], b: ["包子", "bāozi"], adj: ["好吃", "hǎochī"] }, en: "Dumplings taste <b>better than</b> baozi.", sub: "Same frame, new things: A 比 B + adjective." }
    ]
  });
  
  /* 比 (2) — no 很 / 非常 after 比; 更 or 还 instead */
  VIS.bi2 = () => formsVis("gv-bi2", {
    all: [
      ["a", "今天", "jīntiān", "p", "", "A"],
      ["bi", "比", "bǐ", "m"],
      ["b", "昨天", "zuótiān", "p", "is-jade", "B"],
      ["deg", "更", "gèng", "f"],
      ["adj", "热", "rè", "f"]
    ],
    forms: [
      { lab: "今天比昨天热", step: 1, on: "a bi b adj", p: "。", en: "Today is hotter than yesterday.", sub: "A plain 比 sentence already means “more than”." },
      { lab: "比……很热 ✗", step: 2, on: "a bi b deg adj", set: { deg: ["很", "hěn"] }, ghost: "deg", flag: { deg: "✗ not here" }, p: "。", en: "Not allowed: 很 after 比.", sub: "After <span class=\"han\">比</span> you can't put <span class=\"han\">很</span> before the adjective." },
      { lab: "比……非常热 ✗", step: 2, on: "a bi b deg adj", set: { deg: ["非常", "fēicháng"] }, ghost: "deg", flag: { deg: "✗ not here" }, p: "。", en: "Not allowed: 非常 after 比.", sub: "<span class=\"han\">非常</span> doesn't fit here either." },
      { lab: "更热", step: 3, on: "a bi b deg adj", set: { deg: ["更", "gèng"] }, flag: { deg: "even more" }, p: "。", en: "Today is <b>even hotter</b> than yesterday.", sub: "<span class=\"han\">更</span> goes right before the adjective." },
      { lab: "还热", step: 3, on: "a bi b deg adj", set: { deg: ["还", "hái"] }, flag: { deg: "even more" }, p: "。", en: "Today is <b>even hotter</b> than yesterday.", sub: "<span class=\"han\">还</span> works the same way." },
      { lab: "奶茶比牛奶还好喝", step: 4, on: "a bi b deg adj", set: { a: ["奶茶", "nǎichá"], b: ["牛奶", "niúnǎi"], deg: ["还", "hái"], adj: ["好喝", "hǎohē"] }, flag: { deg: "even more", b: "B is already good" }, p: "。", en: "Milk is already good. Milk tea is <b>even better</b>.", sub: "更 and 还 are for when B already has the quality." }
    ]
  });
  
  /* 虽然……但是…… — pair, just 但是, just 虽然 */
  VIS.suiran = () => formsVis("gv-suiran", {
    all: [
      ["sui", "虽然", "suīrán", "m"],
      ["c1", "你忘了", "nǐ wàng le", "f", "", "one side"],
      ["dan", "但是", "dànshì", "m"],
      ["c2", "我记得", "wǒ jìde", "p", "is-jade", "the other side"]
    ],
    forms: [
      { lab: "你忘了，我记得", step: 1, on: "c1 c2", p: "。", en: "You forgot. I remember.", sub: "Two halves that pull in opposite directions." },
      { lab: "虽然……但是……", step: 2, on: "sui c1 dan c2", p: "。", en: "<b>Although</b> you forgot, I remember.", sub: "<span class=\"han\">虽然</span> gives the side you concede. <span class=\"han\">但是</span> turns to the other side." },
      { lab: "只用但是", step: 3, on: "c1 dan c2", set: { c1: ["外边下雪了", "wàibian xià xuě le"], c2: ["不太冷", "bú tài lěng"] }, p: "。", en: "It's snowing outside, <b>but</b> it's not too cold.", sub: "Either word can stand alone. Here only <span class=\"han\">但是</span> is used." },
      { lab: "只用虽然", step: 4, on: "sui c1 c2", set: { c1: ["觉得有点儿累", "juéde yǒudiǎnr lèi"], c2: ["我还是走回家了", "wǒ háishi zǒu huí jiā le"] }, p: "。", en: "<b>Although</b> I felt a bit tired, I still walked home.", sub: "Here only <span class=\"han\">虽然</span> is used, and <span class=\"han\">还是</span> backs it up." }
    ]
  });

  /* 没有 — not as … as; 这么 / 那么 stress B; 有 in questions */
  VIS.meiyou = () => formsVis("gv-meiyou", {
    all: [
      ["a", "昨天", "zuótiān", ""],
      ["neg", "没有", "méiyǒu", "m"],
      ["b", "今天", "jīntiān", "", "is-jade"],
      ["deg", "这么", "zhème", "f"],
      ["adj", "冷", "lěng", ""],
      ["q", "吗", "ma", "f"]
    ],
    forms: [
      { lab: "没有", step: 1, on: "a neg b adj", flag: { a: "A", b: "B" }, p: "。", en: "Yesterday wasn't <b>as cold as</b> today.", sub: "<span class=\"han\">没有</span> means “not as … as”: B comes out ahead of A." },
      { lab: "这么", step: 2, on: "a neg b deg adj", flag: { a: "A", b: "B", deg: "stress" }, p: "。", en: "Yesterday wasn't nearly as cold as today.", sub: "<span class=\"han\">这么</span> before the adjective stresses how high B is." },
      { lab: "那么", step: 2, on: "a neg b deg adj", set: { a: ["儿子的个子", "érzi de gèzi"], b: ["他", "tā"], deg: ["那么", "nàme"], adj: ["高", "gāo"] }, flag: { a: "A", b: "B", deg: "stress" }, p: "。", en: "The son isn't nearly as tall as him.", sub: "<span class=\"han\">那么</span> works the same way. It is for something farther away." },
      { lab: "有…吗？", step: 3, on: "a neg b adj q", set: { a: ["妹妹", "mèimei"], neg: ["有", "yǒu"], b: ["姐姐", "jiějie"], adj: ["高", "gāo"] }, flag: { a: "A", b: "B" }, p: "？", en: "Is the younger sister <b>as tall as</b> the elder?", sub: "In a question the positive form <span class=\"han\">有</span> is used, with <span class=\"han\">吗</span> at the end." },
      { lab: "有…好看吗？", step: 3, on: "a neg b adj q", set: { a: ["那件衣服", "nà jiàn yīfu"], neg: ["有", "yǒu"], b: ["这件", "zhè jiàn"], adj: ["好看", "hǎokàn"] }, flag: { a: "A", b: "B" }, p: "？", en: "Is that one <b>as nice as</b> this one?", sub: "Same shape: A <span class=\"han\">有</span> B adjective <span class=\"han\">吗</span>?" }
    ]
  });
  
  /* 离 — the gap between A and B, in space or in time */
  VIS.li = () => formsVis("gv-li", {
    all: [
      ["a", "咖啡店", "kāfēidiàn", ""],
      ["li", "离", "lí", "m"],
      ["b", "这儿", "zhèr", "", "is-jade"],
      ["adv", "还有", "háiyǒu", "f"],
      ["pred", "有点儿远", "yǒudiǎnr yuǎn", "f"]
    ],
    forms: [
      { lab: "A离B", step: 1, on: "a li b pred", flag: { a: "A", b: "B" }, p: "。", en: "The café is <b>a bit far from</b> here.", sub: "<span class=\"han\">离</span> measures the gap between A and B." },
      { lab: "不远", step: 2, on: "a li b pred", set: { a: ["学校", "xuéxiào"], b: ["医院", "yīyuàn"], pred: ["不远", "bù yuǎn"] }, flag: { a: "A", b: "B" }, p: "。", en: "The school <b>isn't far from</b> the hospital.", sub: "<span class=\"han\">不</span> goes before the adjective." },
      { lab: "很近", step: 2, on: "a li b pred", set: { a: ["我家", "wǒ jiā"], b: ["公司", "gōngsī"], pred: ["很近", "hěn jìn"] }, flag: { a: "A", b: "B" }, p: "。", en: "My home is <b>very close to</b> the company.", sub: "The same pattern works with near and far." },
      { lab: "生日", step: 3, on: "a li b adv pred", set: { a: ["现在", "xiànzài"], b: ["我的生日", "wǒ de shēngrì"], pred: ["三天", "sān tiān"] }, flag: { a: "now", b: "event", adv: "time left" }, p: "。", en: "It's <b>three days</b> until my birthday.", sub: "<span class=\"han\">离</span> counts time too: how long is left until B." },
      { lab: "下班", step: 3, on: "a li b adv pred", set: { a: ["现在", "xiànzài"], b: ["下班", "xiàbān"], pred: ["一个小时", "yí ge xiǎoshí"] }, flag: { a: "now", b: "event", adv: "time left" }, p: "。", en: "There's still <b>an hour</b> until we finish work.", sub: "Time left is <span class=\"han\">还有</span> + a length of time." }
    ]
  });
  
  /* 时量补语 — how long; where the object goes; repeating the verb; final 了 */
  VIS.shiliang = () => formsVis("gv-shiliang", {
    all: [
      ["s", "他们", "tāmen", ""],
      ["vo", "学中文", "xué Zhōngwén", "p"],
      ["v", "学", "xué", ""],
      ["le", "了", "le", "m"],
      ["x", "一个小时", "yí ge xiǎoshí", ""],
      ["end", "两年", "liǎng nián", ""]
    ],
    forms: [
      { lab: "学了两年", step: 1, on: "s v le end", flag: { end: "how long" }, p: "。", en: "They studied for <b>two years</b>.", sub: "The time goes straight after the verb: subject + verb + <span class=\"han\">了</span> + time." },
      { lab: "时间 + 电视", step: 2, on: "s v le x end", set: { s: ["我", "wǒ"], v: ["看", "kàn"], x: ["一个晚上", "yí ge wǎnshang"], end: ["电视", "diànshì"] }, flag: { x: "how long", end: "thing" }, p: "。", en: "I watched TV for <b>a whole evening</b>.", sub: "A thing (<span class=\"han\">电视</span>) goes <b>after</b> the time." },
      { lab: "等了她…", step: 2, on: "s v le x end", set: { s: ["李文", "Lǐ Wén"], v: ["等", "děng"], x: ["她", "tā"], end: ["一个小时", "yí ge xiǎoshí"] }, flag: { x: "pronoun", end: "how long" }, p: "。", en: "Li Wen waited <b>for her</b> for an hour.", sub: "A pronoun or a name goes <b>before</b> the time." },
      { lab: "学中文学了", step: 3, on: "s vo v le end", flag: { vo: "verb + object", v: "verb again", end: "how long" }, p: "。", en: "They studied Chinese for <b>two years</b>.", sub: "Say the verb with its object, then repeat the verb and add the time." },
      { lab: "游泳游了", step: 3, on: "s vo v le end", set: { s: ["安妮", "Ānnī"], vo: ["游泳", "yóuyǒng"], v: ["游", "yóu"], end: ["一个下午", "yí ge xiàwǔ"] }, flag: { vo: "separable word", v: "verb again", end: "how long" }, p: "。", en: "Annie swam for <b>the whole afternoon</b>.", sub: "A separable word <b>must</b> repeat its verb before the time." },
      { lab: "跑了两个小时", step: 4, on: "s vo v le end", set: { s: ["陈天中", "Chén Tiānzhōng"], vo: ["跑步", "pǎobù"], v: ["跑", "pǎo"], end: ["两个小时", "liǎng ge xiǎoshí"] }, flag: { end: "how long" }, p: "。", en: "Chen Tianzhong ran for <b>two hours</b>. (It's over.)", sub: "One <span class=\"han\">了</span>, after the verb: finished." },
      { lab: "…了 + 了", step: 4, on: "s vo v le x end", set: { s: ["陈天中", "Chén Tiānzhōng"], vo: ["跑步", "pǎobù"], v: ["跑", "pǎo"], x: ["两个小时", "liǎng ge xiǎoshí"], end: ["了", "le"] }, flag: { x: "how long", end: "still going" }, p: "。", en: "Chen Tianzhong <b>has been running</b> for two hours. (He still is.)", sub: "A second <span class=\"han\">了</span> at the end: the action is still going on." }
    ]
  });

  /* ---- lessons 10–15 ---- */
  /* 主谓谓语句 — the predicate is itself a small subject + predicate */
  VIS.zhuwei = () => formsVis("gv-zhuwei", {
    all: [
      ["s", "弟弟", "dìdi", "p", "", "subject"],
      ["s2", "手", "shǒu", "f", "", "small subject"],
      ["pred", "很小", "hěn xiǎo", "", "", "its predicate"],
      ["q", "吗", "ma", "m"]
    ],
    forms: [
      { lab: "弟弟手很小", step: 1, on: "s s2 pred", p: "。", en: "My younger brother has <b>small hands</b>.", sub: "<span class=\"han\">手很小</span> is a subject + predicate of its own. Together it describes <span class=\"han\">弟弟</span>." },
      { lab: "刘明工作很忙", step: 2, on: "s s2 pred", set: { s: ["刘明", "Liú Míng"], s2: ["工作", "gōngzuò"], pred: ["很忙", "hěn máng"] }, flag: { s2: "part of 刘明" }, p: "。", en: "Liu Ming is <b>very busy at work</b>.", sub: "The small subject <span class=\"han\">工作</span> is a part of the main subject." },
      { lab: "陈天中学习很好", step: 2, on: "s s2 pred", set: { s: ["陈天中", "Chén Tiānzhōng"], s2: ["学习", "xuéxí"], pred: ["很好", "hěn hǎo"] }, flag: { s2: "part of him" }, p: "。", en: "Chen Tianzhong <b>does very well in his studies</b>.", sub: "Same shape: main subject, then a part of it, then what it is like." },
      { lab: "这件事他知道", step: 3, on: "s s2 pred", set: { s: ["这件事", "zhè jiàn shì"], s2: ["他", "tā"], pred: ["知道", "zhīdào"] }, flag: { s2: "related to it" }, p: "。", en: "<b>He knows</b> about this.", sub: "<span class=\"han\">他</span> isn't part of <span class=\"han\">这件事</span>, but it is related to it." },
      { lab: "我的书包你看见了吗", step: 4, on: "s s2 pred q", set: { s: ["我的书包", "wǒ de shūbāo"], s2: ["你", "nǐ"], pred: ["看见了", "kànjiàn le"] }, flag: { s2: "related to it" }, p: "？", en: "Have you seen <b>my schoolbag</b>?", sub: "The bag comes first; <span class=\"han\">你看见了吗</span> asks about it." }
    ]
  });

  /* 选择问句 — 还是 offers a choice in a question */
  VIS.xuanze = () => formsVis("gv-xuanze", {
    all: [
      ["s", "你", "nǐ", ""],
      ["v", "吃", "chī", ""],
      ["shi", "是", "shì", "m"],
      ["a", "饺子", "jiǎozi", "f", "", "A"],
      ["hs", "还是", "háishi", "m", "", "or"],
      ["c", "包子", "bāozi", "f", "is-jade", "B"]
    ],
    forms: [
      { lab: "饺子还是包子", step: 1, on: "s v a hs c", p: "？", en: "Will you have <b>dumplings or baozi</b>?", sub: "<span class=\"han\">还是</span> sits between the two choices." },
      { lab: "今天还是明天", step: 1, on: "a hs c", set: { a: ["今天", "jīntiān"], c: ["明天", "míngtiān"] }, p: "？", en: "<b>Today or tomorrow</b>?", sub: "After <span class=\"han\">我们什么时候去看电影？</span> the choice can stand on its own." },
      { lab: "是……还是……", step: 2, on: "shi a hs c", set: { a: ["您准备考试", "nín zhǔnbèi kǎoshì"], c: ["我准备考试", "wǒ zhǔnbèi kǎoshì"] }, p: "？", en: "Is it <b>you</b> preparing for the exam, <b>or me</b>?", sub: "<span class=\"han\">是</span> can go in front of A." },
      { lab: "打篮球、踢足球还是游泳", step: 3, on: "s v a hs c", set: { v: ["更喜欢", "gèng xǐhuan"], a: ["打篮球、踢足球", "dǎ lánqiú, tī zúqiú"], c: ["游泳", "yóuyǒng"] }, flag: { a: "A, B", c: "C" }, p: "？", en: "Which do you like more: basketball, football <b>or</b> swimming?", sub: "List the choices with <span class=\"han\">、</span> and put <span class=\"han\">还是</span> before the last one." },
      { lab: "茶、咖啡还是奶茶", step: 3, on: "s v a hs c", set: { v: ["喝", "hē"], a: ["茶、咖啡", "chá, kāfēi"], c: ["奶茶", "nǎichá"] }, flag: { a: "A, B", c: "C" }, p: "？", en: "Will you have tea, coffee <b>or</b> milk tea?", sub: "Three choices, one <span class=\"han\">还是</span>." },
      { lab: "饺子。", step: 4, on: "a", flag: { a: "the choice" }, p: "。", en: "Dumplings.", sub: "The answer picks one: <span class=\"han\">你吃饺子还是包子？——饺子。</span>" }
    ]
  });

  /* 要/快/快要/就要……了 — about to happen; 就要 with a time word */
  VIS.jiuyao = () => formsVis("gv-jiuyao", {
    all: [
      ["s", "火车", "huǒchē", ""],
      ["t", "下星期", "xià xīngqī", "p", "", "time word"],
      ["m", "快", "kuài", "m"],
      ["v", "开", "kāi", "f"],
      ["le", "了", "le", "m"]
    ],
    forms: [
      { lab: "快……了", step: 1, on: "s m v le", p: "。", en: "The train is <b>about to</b> leave.", sub: "<span class=\"han\">快</span> and <span class=\"han\">了</span> wrap the action." },
      { lab: "快要……了", step: 2, on: "s m v le", set: { s: ["饭菜", "fàncài"], m: ["快要", "kuài yào"], v: ["做好", "zuòhǎo"] }, p: "。", en: "The food is <b>nearly</b> ready.", sub: "<span class=\"han\">快要</span> works the same way." },
      { lab: "要……了", step: 3, on: "m v le", set: { m: ["要", "yào"], v: ["下雨", "xià yǔ"] }, p: "。", en: "It's <b>going to</b> rain.", sub: "<span class=\"han\">要</span> alone says it too." },
      { lab: "下星期就要……了", step: 4, on: "s t m v le", set: { s: ["我们", "wǒmen"], m: ["就要", "jiù yào"], v: ["考试", "kǎoshì"] }, flag: { m: "with a time word" }, p: "。", en: "We have the exam <b>next week</b>.", sub: "With a time word like <span class=\"han\">下星期</span>, use <span class=\"han\">就要</span>." },
      { lab: "明天就要……了", step: 4, on: "s t m v le", set: { s: ["我", "wǒ"], t: ["明天", "míngtiān"], m: ["就要", "jiù yào"], v: ["回国", "huí guó"] }, flag: { m: "with a time word" }, p: "。", en: "I'm going back to my country <b>tomorrow</b>.", sub: "Same pattern: time word, <span class=\"han\">就要</span>, action, <span class=\"han\">了</span>." }
    ]
  });
  /* 着 (1) — verb + 着: an action or state keeps going; 没 + verb + 着 */
  VIS.zhe1 = () => formsVis("gv-zhe1", {
    all: [
      ["s", "教室的门", "jiàoshì de mén", ""],
      ["neg", "没", "méi", "m"],
      ["v", "开", "kāi", "f"],
      ["zhe", "着", "zhe", "m"],
      ["ne", "呢", "ne", ""]
    ],
    forms: [
      { lab: "坐着", step: 1, on: "s v zhe", set: { s: ["那你在这儿", "nà nǐ zài zhèr"], v: ["坐", "zuò"] }, flag: { zhe: "keeps going" }, p: "。", en: "Then you <b>sit</b> here.", sub: "<span class=\"han\">着</span> right after the verb: the action keeps going." },
      { lab: "拿着呢", step: 1, on: "s v zhe ne", set: { s: ["我", "wǒ"], v: ["拿", "ná"] }, flag: { zhe: "keeps going" }, p: "。", en: "I've <b>got it</b> (in my hand).", sub: "In the dialogues <span class=\"han\">呢</span> often closes the sentence: <span class=\"han\">别找了，我拿着呢</span>." },
      { lab: "门开着", step: 2, on: "s v zhe", flag: { zhe: "state stays" }, p: "。", en: "The classroom door <b>is open</b>.", sub: "Someone opened the door, and it stays open." },
      { lab: "门没开着", step: 3, on: "s neg v zhe", flag: { neg: "before the verb" }, p: "。", en: "The classroom door <b>isn't open</b>.", sub: "Negative: <span class=\"han\">没（有）</span> goes before the verb, and <span class=\"han\">着</span> stays." },
      { lab: "没有开着", step: 3, on: "s neg v zhe", set: { s: ["窗户", "chuānghu"], neg: ["没有", "méiyǒu"] }, flag: { neg: "before the verb" }, p: "。", en: "The window <b>isn't open</b>.", sub: "<span class=\"han\">没有</span> works the same as <span class=\"han\">没</span>." }
    ]
  });

  /* 着 (2) — verb + 着 + object; three ways to ask */
  VIS.zhe2 = () => formsVis("gv-zhe2", {
    all: [
      ["s", "她", "tā", ""],
      ["neg", "没", "méi", "m"],
      ["v", "穿", "chuān", "f"],
      ["mid", "没", "méi", "m"],
      ["v2", "拿", "ná", "f"],
      ["zhe", "着", "zhe", "m"],
      ["o", "白色的裤子", "báisè de kùzi", "p"],
      ["q", "吗", "ma", "f"]
    ],
    forms: [
      { lab: "穿着裤子", step: 1, on: "s v zhe o", flag: { o: "object after 着" }, p: "。", en: "She <b>is wearing</b> white trousers.", sub: "The object comes after <span class=\"han\">着</span>: verb + 着 + object." },
      { lab: "下着雨", step: 1, on: "s v zhe o", set: { s: ["外边", "wàibian"], v: ["下", "xià"], o: ["雨", "yǔ"] }, flag: { o: "object after 着" }, p: "。", en: "It<b>'s raining</b> outside.", sub: "Same order: <span class=\"han\">下着雨</span>, never <span class=\"han\">下雨着</span>." },
      { lab: "没拿着咖啡", step: 2, on: "s neg v zhe o", set: { s: ["陈天中", "Chén Tiānzhōng"], v: ["拿", "ná"], o: ["咖啡", "kāfēi"] }, flag: { neg: "before the verb", o: "object after 着" }, p: "。", en: "Chen Tianzhong <b>isn't holding</b> a coffee.", sub: "<span class=\"han\">没</span> before the verb; the object still follows <span class=\"han\">着</span>." },
      { lab: "……吗？", step: 3, on: "s v zhe q", set: { s: ["教室的门", "jiàoshì de mén"], v: ["开", "kāi"] }, flag: { q: "ask" }, p: "？", en: "Is the classroom door <b>open</b>?", sub: "Way 1: add <span class=\"han\">吗</span> at the end." },
      { lab: "……没有？", step: 4, on: "s v zhe q", set: { s: ["白家月", "Bái Jiāyuè"], v: ["坐", "zuò"], q: ["没有", "méiyǒu"] }, flag: { q: "ask" }, p: "？", en: "Is Bai Jiayue <b>sitting down</b>?", sub: "Way 2: add <span class=\"han\">没有</span> at the end." },
      { lab: "拿没拿着", step: 5, on: "s v mid v2 zhe o", set: { v: ["拿", "ná"], o: ["手机", "shǒujī"] }, flag: { mid: "verb 没 verb" }, p: "？", en: "Does she <b>have</b> her phone with her?", sub: "Way 3: verb + <span class=\"han\">没</span> + verb + <span class=\"han\">着</span>." }
    ]
  });

  /* 最 — before an adjective or a verb of feeling: above all the others */
  VIS.zui = () => formsVis("gv-zui", {
    all: [
      ["grp", "在我们家，", "zài wǒmen jiā", "", "is-jade"],
      ["s", "爸爸", "bàba", "p"],
      ["vd", "说中文说得", "shuō Zhōngwén shuō de", ""],
      ["zui", "最", "zuì", "m"],
      ["adj", "高", "gāo", "f"],
      ["rest", "吃中国菜", "chī Zhōngguó cài", ""]
    ],
    forms: [
      { lab: "爸爸最高", step: 1, on: "grp s zui adj", flag: { grp: "the group", zui: "the most" }, p: "。", en: "In our family, Dad is <b>the tallest</b>.", sub: "<span class=\"han\">最</span> + adjective: taller than everyone else in the group." },
      { lab: "最喜欢", step: 2, on: "s zui adj rest", set: { s: ["你", "nǐ"], adj: ["喜欢", "xǐhuan"] }, flag: { zui: "the most" }, p: "。", en: "You like Chinese food <b>the most</b>.", sub: "<span class=\"han\">最</span> also goes before a verb of feeling like <span class=\"han\">喜欢</span>." },
      { lab: "最想", step: 2, on: "s zui adj rest", set: { s: ["我", "wǒ"], adj: ["想", "xiǎng"], rest: ["去西安旅游", "qù Xī'ān lǚyóu"] }, flag: { zui: "the most" }, p: "。", en: "Xi'an is where I <b>most</b> want to travel.", sub: "<span class=\"han\">想</span> is a verb of feeling too." },
      { lab: "说得最好", step: 3, on: "grp s vd zui adj", set: { grp: ["你们班", "nǐmen bān"], s: ["谁", "shéi"], adj: ["好", "hǎo"] }, flag: { grp: "the group", zui: "the most" }, p: "？", en: "Who in your class speaks Chinese <b>best</b>?", sub: "<span class=\"han\">最</span> + adjective can come after <span class=\"han\">得</span>." },
      { lab: "做得最好吃", step: 3, on: "s vd zui adj", set: { s: ["这里的鱼", "zhèli de yú"], vd: ["做得", "zuò de"], adj: ["好吃", "hǎochī"] }, flag: { zui: "the most" }, p: "。", en: "The fish here is cooked <b>the best</b>.", sub: "Same move: verb + <span class=\"han\">得</span> + <span class=\"han\">最</span> + adjective." }
    ]
  });
  /* 比较句（4） — A 比 B + adjective + 多了 / 得多: a big difference */
  VIS.biduo = () => formsVis("gv-biduo", {
    all: [
      ["a", "我这里", "wǒ zhèlǐ", "p", "", "A"],
      ["bi", "比", "bǐ", "m"],
      ["b", "北京", "Běijīng", "p", "is-jade", "B"],
      ["adj", "冷", "lěng", "f"],
      ["deg", "多了", "duō le", "m"]
    ],
    forms: [
      { lab: "比北京冷", step: 1, on: "a bi b adj", p: "。", en: "It's colder here than in Beijing.", sub: "A plain <span class=\"han\">比</span> sentence: it doesn't say by how much." },
      { lab: "冷多了", step: 2, on: "a bi b adj deg", flag: { deg: "much" }, p: "。", en: "It's <b>much</b> colder here than in Beijing.", sub: "<span class=\"han\">多了</span> goes right after the adjective: the gap is big." },
      { lab: "快得多", step: 3, on: "a bi b adj deg", set: { a: ["坐飞机", "zuò fēijī"], b: ["坐火车", "zuò huǒchē"], adj: ["快", "kuài"], deg: ["得多", "de duō"] }, flag: { deg: "much" }, p: "。", en: "Flying is <b>much faster</b> than taking the train.", sub: "<span class=\"han\">得多</span> also goes after the adjective." },
      { lab: "好喝得多", step: 4, on: "a bi b adj deg", set: { a: ["红茶", "hóngchá"], b: ["绿茶", "lǜchá"], adj: ["好喝", "hǎohē"], deg: ["得多", "de duō"] }, flag: { deg: "= 多了" }, p: "。", en: "Black tea tastes <b>much better</b> than green tea.", sub: "<span class=\"han\">得多</span> and <span class=\"han\">多了</span> mean the same." },
      { lab: "好喝多了", step: 4, on: "a bi b adj deg", set: { a: ["红茶", "hóngchá"], b: ["绿茶", "lǜchá"], adj: ["好喝", "hǎohē"], deg: ["多了", "duō le"] }, flag: { deg: "= 得多" }, p: "。", en: "Black tea tastes <b>much better</b> than green tea.", sub: "Swap in <span class=\"han\">多了</span>: same meaning." }
    ]
  });

  /* 比较句（5） — with verb + 得 + adjective, 比 + B goes before the verb or after 得 */
  VIS.bide = () => formsVis("gv-bide", {
    all: [
      ["a", "妈妈", "māma", "p", "", "A"],
      ["bi1", "比", "bǐ", "m"],
      ["b1", "我", "wǒ", "p", "is-jade", "B"],
      ["v", "睡", "shuì", ""],
      ["de", "得", "de", "f"],
      ["bi2", "比", "bǐ", "m"],
      ["b2", "我", "wǒ", "p", "is-jade", "B"],
      ["adj", "晚", "wǎn", ""]
    ],
    forms: [
      { lab: "睡得晚", step: 1, on: "a v de adj", p: "。", en: "Mum goes to bed late.", sub: "Verb + <span class=\"han\">得</span> + adjective: the complement of state." },
      { lab: "比我睡得晚", step: 2, on: "a bi1 b1 v de adj", p: "。", en: "Mum goes to bed <b>later than</b> me.", sub: "<span class=\"han\">比</span> + B can go before the verb." },
      { lab: "比今天下得大", step: 2, on: "a bi1 b1 v de adj", set: { a: ["昨天", "zuótiān"], b1: ["今天", "jīntiān"], v: ["下", "xià"], adj: ["大", "dà"] }, p: "。", en: "It rained <b>harder</b> yesterday than today.", sub: "Same frame: A 比 B + verb + 得 + adjective." },
      { lab: "跑得比白家月快", step: 3, on: "a v de bi2 b2 adj", set: { a: ["李文", "Lǐ Wén"], v: ["跑", "pǎo"], b2: ["白家月", "Bái Jiāyuè"], adj: ["快", "kuài"] }, p: "。", en: "Li Wen runs <b>faster than</b> Bai Jiayue.", sub: "Or <span class=\"han\">比</span> + B goes after <span class=\"han\">得</span>, right before the adjective." },
      { lab: "睡得比我晚", step: 4, on: "a v de bi2 b2 adj", flag: { bi2: "same meaning" }, p: "。", en: "Mum goes to bed <b>later than</b> me.", sub: "<span class=\"han\">妈妈睡得比我晚</span> = <span class=\"han\">妈妈比我睡得晚</span>." }
    ]
  });

  /* 比较句（6） — verb with an object and 得: object first, or repeat the verb */
  VIS.biobj = () => formsVis("gv-biobj", {
    all: [
      ["s", "他", "tā", "", "", "A"],
      ["vo", "踢足球", "tī zúqiú", "p"],
      ["bi1", "比", "bǐ", "m"],
      ["b1", "我", "wǒ", "", "is-jade", "B"],
      ["v", "踢", "tī", "f"],
      ["de", "得", "de", "m"],
      ["bi2", "比", "bǐ", "m"],
      ["b2", "我", "wǒ", "", "is-jade", "B"],
      ["adj", "好", "hǎo", ""]
    ],
    forms: [
      { lab: "踢足球踢得很好", step: 1, on: "s vo v de adj", set: { adj: ["很好", "hěn hǎo"] }, flag: { vo: "verb + object", v: "verb again" }, p: "。", en: "He plays football very well.", sub: "<span class=\"han\">得</span> can't follow the object, so the verb is said again." },
      { lab: "汉字写得比……", step: 2, on: "s vo v de bi2 b2 adj", set: { s: ["白家月", "Bái Jiāyuè"], vo: ["汉字", "Hànzì"], v: ["写", "xiě"], b2: ["陈天中", "Chén Tiānzhōng"] }, flag: { vo: "object first" }, p: "。", en: "Bai Jiayue writes characters <b>better than</b> Chen Tianzhong.", sub: "Move the object to the front and say the verb once." },
      { lab: "踢足球比我踢得", step: 3, on: "s vo bi1 b1 v de adj", flag: { vo: "verb + object", v: "verb again" }, p: "。", en: "He plays football <b>better than</b> me.", sub: "Or repeat the verb. <span class=\"han\">比</span> + B goes before the second <span class=\"han\">踢</span>." },
      { lab: "踢足球踢得比我", step: 3, on: "s vo v de bi2 b2 adj", flag: { vo: "verb + object", v: "verb again" }, p: "。", en: "He plays football <b>better than</b> me.", sub: "With the repeated verb, <span class=\"han\">比</span> + B can also follow <span class=\"han\">得</span>." },
      { lab: "跑步跑得比我", step: 4, on: "s vo v de bi2 b2 adj", set: { s: ["你", "nǐ"], vo: ["跑步", "pǎobù"], v: ["跑", "pǎo"], adj: ["快", "kuài"] }, flag: { vo: "separable word", v: "repeat 跑" }, p: "。", en: "You run <b>faster than</b> me.", sub: "<span class=\"han\">跑步</span> is a separable word: repeat its verb part <span class=\"han\">跑</span> before <span class=\"han\">得</span>." }
    ]
  });
  /* 双宾语句 (2) — 拿 / 送 / 卖 + 给 + person + thing */
  VIS.songgei = () => formsVis("gv-songgei", {
    all: [
      ["s", "就", "jiù", ""],
      ["v", "送", "sòng", "m"],
      ["gei", "给", "gěi", "m"],
      ["who", "她", "tā", "p", "is-jade", "person"],
      ["what", "花", "huā", "f", "", "thing"],
      ["ba", "吧", "ba", ""]
    ],
    forms: [
      { lab: "送给她花", step: 1, on: "s v gei who what ba", p: "。", en: "Teacher Wang likes flowers, so let's <b>give her flowers</b>.", sub: "One verb, two objects: the <b>person</b> first, then the <b>thing</b>." },
      { lab: "送给她一本书", step: 1, on: "s v gei who what", set: { s: ["我想", "wǒ xiǎng"], what: ["一本书", "yì běn shū"] }, p: "。", en: "I'd like to <b>give her a book</b>.", sub: "Same order: <span class=\"han\">她</span> (person), then <span class=\"han\">一本书</span> (thing)." },
      { lab: "拿给我一杯水", step: 2, on: "s v gei who what", set: { s: ["她", "tā"], v: ["拿", "ná"], who: ["我", "wǒ"], what: ["一杯水", "yì bēi shuǐ"] }, p: "。", en: "She <b>brought me</b> a glass of water.", sub: "<span class=\"han\">拿给</span>: bring or hand something to someone." },
      { lab: "卖给我一本中文书", step: 3, on: "s v gei who what", set: { s: ["他", "tā"], v: ["卖", "mài"], who: ["我", "wǒ"], what: ["一本中文书", "yì běn Zhōngwén shū"] }, p: "。", en: "He <b>sold me</b> a Chinese book.", sub: "<span class=\"han\">卖给</span>: sell something to someone." },
      { lab: "送给我一个手机", step: 4, on: "s v gei who what", set: { s: ["爸爸", "bàba"], who: ["我", "wǒ"], what: ["一个手机", "yí ge shǒujī"] }, flag: { gei: "right after the verb" }, p: "。", en: "Dad <b>gave me</b> a phone.", sub: "<span class=\"han\">给</span> comes straight after the verb, then the person, then the thing." }
    ]
  });

  /* 比 (7) — an exact amount after the adjective */
  VIS.binum = () => formsVis("gv-binum", {
    all: [
      ["a", "姐姐", "jiějie", "p", "", "A"],
      ["bi", "比", "bǐ", "m"],
      ["b", "我", "wǒ", "p", "is-jade", "B"],
      ["adj", "大", "dà", ""],
      ["le", "了", "le", ""],
      ["amt", "三岁", "sān suì", "f", "", "how much"]
    ],
    forms: [
      { lab: "姐姐比我大", step: 1, on: "a bi b adj", p: "。", en: "My older sister is <b>older than</b> me.", sub: "A plain <span class=\"han\">比</span> sentence: who is older, but not by how much." },
      { lab: "大三岁", step: 2, on: "a bi b adj amt", p: "。", en: "My older sister is <b>three years</b> older than me.", sub: "The amount goes <b>after</b> the adjective." },
      { lab: "大两岁", step: 2, on: "a bi b adj amt", set: { a: ["我", "wǒ"], b: ["弟弟", "dìdi"], amt: ["两岁", "liǎng suì"] }, p: "。", en: "I'm <b>two years</b> older than my younger brother.", sub: "Same frame: A 比 B + adjective + amount." },
      { lab: "多了十个", step: 3, on: "a bi b adj le amt", set: { a: ["今天的词", "jīntiān de cí"], b: ["昨天", "zuótiān"], adj: ["多", "duō"], amt: ["十个", "shí ge"] }, p: "。", en: "Today there are <b>ten more</b> new words than yesterday.", sub: "The amount is a number + measure word: <span class=\"han\">十个</span>." },
      { lab: "多二十个", step: 3, on: "a bi b adj amt", set: { a: ["这一课的汉字", "zhè yí kè de Hànzì"], b: ["第十课", "dì-shí kè"], adj: ["多", "duō"], amt: ["二十个", "èrshí ge"] }, p: "。", en: "This lesson has <b>twenty more</b> characters than Lesson 10.", sub: "Number + measure word, after the adjective." },
      { lab: "快五个多小时", step: 4, on: "a bi b adj amt", set: { a: ["坐飞机", "zuò fēijī"], b: ["坐火车", "zuò huǒchē"], adj: ["快", "kuài"], amt: ["五个多小时", "wǔ ge duō xiǎoshí"] }, flag: { amt: "over five hours" }, p: "。", en: "Flying is <b>over five hours</b> faster than taking the train.", sub: "The amount can be rough: <span class=\"han\">五个多小时</span>." }
    ]
  });

  /* 比 (8) — 一点儿 / 一些 after the adjective: a small difference */
  VIS.bidian = () => formsVis("gv-bidian", {
    all: [
      ["a", "姐姐", "jiějie", "p", "", "A"],
      ["bi", "比", "bǐ", "m"],
      ["b", "我", "wǒ", "p", "is-jade", "B"],
      ["adj", "高", "gāo", ""],
      ["amt", "一点儿", "yìdiǎnr", "f", "", "a little"]
    ],
    forms: [
      { lab: "姐姐比我高", step: 1, on: "a bi b adj", p: "。", en: "My older sister is <b>taller than</b> me.", sub: "A plain <span class=\"han\">比</span> sentence." },
      { lab: "高一点儿", step: 2, on: "a bi b adj amt", p: "。", en: "My older sister is <b>a little</b> taller than me.", sub: "<span class=\"han\">一点儿</span> after the adjective: the difference is small." },
      { lab: "长一点儿", step: 2, on: "a bi b adj amt", set: { a: ["这条白色的裤子", "zhè tiáo báisè de kùzi"], b: ["那条黑色的", "nà tiáo hēisè de"], adj: ["长", "cháng"] }, p: "。", en: "These white trousers are <b>a little</b> longer than the black ones.", sub: "A 比 B + adjective + <span class=\"han\">一点儿</span>." },
      { lab: "大一些", step: 3, on: "a bi b adj amt", set: { a: ["那间教室", "nà jiān jiàoshì"], b: ["这间", "zhè jiān"], adj: ["大", "dà"], amt: ["一些", "yìxiē"] }, p: "。", en: "That classroom is <b>a little</b> bigger than this one.", sub: "<span class=\"han\">一些</span> works the same way as <span class=\"han\">一点儿</span>." },
      { lab: "贵一点儿", step: 4, on: "bi b adj amt", set: { b: ["我们一起买的那个本子", "wǒmen yìqǐ mǎi de nàge běnzi"], adj: ["贵", "guì"] }, p: "。", en: "(It's) <b>a bit more expensive</b> than the notebook we bought together.", sub: "In conversation A can be left out when it's clear." }
    ]
  });
  /* 存现句 (2) — place + verb + 着 + someone / something */
  VIS.cunxian = () => formsVis("gv-cunxian", {
    all: [
      ["loc", "你家楼下", "nǐ jiā lóuxià", "p"],
      ["v", "站", "zhàn", ""],
      ["zhe", "着", "zhe", "m"],
      ["x", "一个人", "yí ge rén", "f"]
    ],
    forms: [
      { lab: "你家楼下……", step: 1, on: "loc v zhe x", flag: { loc: "place" }, p: "。", en: "Someone is standing <b>downstairs at your place</b>.", sub: "The sentence opens with the <b>place</b>." },
      { lab: "拿着", step: 2, on: "loc v zhe x", set: { loc: ["爸爸手里", "bàba shǒu li"], v: ["拿", "ná"], x: ["一杯咖啡", "yì bēi kāfēi"] }, flag: { zhe: "verb + 着" }, p: "。", en: "Dad is <b>holding</b> a cup of coffee.", sub: "<span class=\"han\">着</span> goes right after the verb." },
      { lab: "坐着不少学生", step: 3, on: "loc v zhe x", set: { loc: ["那间教室里", "nà jiān jiàoshì li"], v: ["坐", "zuò"], x: ["不少学生", "bù shǎo xuésheng"] }, flag: { x: "who is there" }, p: "。", en: "<b>Quite a few students</b> are sitting in that classroom.", sub: "Who or what is there comes last, usually not a specific one." },
      { lab: "写着几个汉字", step: 3, on: "loc v zhe x", set: { loc: ["本子上面", "běnzi shàngmian"], v: ["写", "xiě"], x: ["几个汉字", "jǐ ge Hànzì"] }, flag: { x: "what is there" }, p: "。", en: "<b>A few Chinese characters</b> are written on the notebook.", sub: "Things work the same way as people." },
      { lab: "椅子上坐着一个人", step: 4, on: "loc v zhe x", set: { loc: ["你的椅子上", "nǐ de yǐzi shang"], v: ["坐", "zuò"] }, flag: { loc: "location", v: "verb", zhe: "着", x: "person / thing" }, p: "。", en: "Someone is sitting on your chair.", sub: "Location + verb + <span class=\"han\">着</span> + person / thing." }
    ]
  });

  /* 多 — in an exclamation: how …! */
  VIS.duoexcl = () => formsVis("gv-duoexcl", {
    all: [
      ["s", "你一个人在这儿", "nǐ yí ge rén zài zhèr", ""],
      ["duo", "多", "duō", "m"],
      ["adj", "没意思", "méi yìsi", "f"],
      ["a", "啊", "a", ""]
    ],
    forms: [
      { lab: "好看", step: 1, on: "adj", set: { adj: ["好看", "hǎokàn"] }, p: "。", en: "It looks nice.", sub: "A plain adjective: a simple statement." },
      { lab: "多好看啊", step: 1, on: "duo adj a", set: { adj: ["好看", "hǎokàn"] }, flag: { duo: "how …!" }, p: "！", en: "<b>How</b> nice it looks!", sub: "<span class=\"han\">多</span> before the adjective, <span class=\"han\">啊</span> at the end: a very high degree." },
      { lab: "多没意思啊", step: 2, on: "s duo adj a", flag: { adj: "a phrase" }, p: "！", en: "It's <b>so boring</b> for you here on your own!", sub: "A longer phrase fits too, even a negative one like <span class=\"han\">没意思</span>." },
      { lab: "一起去多好啊", step: 3, on: "s duo adj a", set: { s: ["我们一起去", "wǒmen yìqǐ qù"], adj: ["好", "hǎo"] }, flag: { s: "an action" }, p: "！", en: "<b>How great</b> if we went together!", sub: "The thing being judged can be a whole action." },
      { lab: "手表多贵啊", step: 4, on: "s duo adj a", set: { s: ["这块手表", "zhè kuài shǒubiǎo"], adj: ["贵", "guì"] }, p: "！", en: "Don't buy it, this watch is <b>so expensive</b>!", sub: "Common in conversation, to react strongly." },
      { lab: "孩子们多高兴啊", step: 4, on: "s duo adj a", set: { s: ["孩子们", "háizimen"], adj: ["高兴", "gāoxìng"] }, p: "！", en: "Look <b>how happy</b> the children are!", sub: "Same frame: subject + <span class=\"han\">多</span> + adjective + <span class=\"han\">啊</span>." }
    ]
  });

  /* 复合趋向补语 — verb + 上 / 下 / 进 / 出 / 回 / 过 + 来 / 去, and where the object goes */
  VIS.fuhequ = () => formsVis("gv-fuhequ", {
    all: [
      ["s", "她经常", "tā jīngcháng", ""],
      ["v", "跑", "pǎo", ""],
      ["d", "上", "shàng", "f"],
      ["o", "教室", "jiàoshì", "p"],
      ["dir", "来", "lái", "m"],
      ["end", "找我玩", "zhǎo wǒ wán", ""]
    ],
    forms: [
      { lab: "跑上来", step: 1, on: "s v d dir end", flag: { d: "direction", dir: "来 / 去" }, p: "。", en: "She often <b>runs up</b> to play with me.", sub: "Verb, then <span class=\"han\">上 下 进 出 回 过</span>, then <span class=\"han\">来</span> or <span class=\"han\">去</span>." },
      { lab: "走上去", step: 2, on: "s v d dir end", set: { s: ["我们", "wǒmen"], v: ["走", "zǒu"], dir: ["去", "qù"], end: ["吧", "ba"] }, flag: { dir: "away from me" }, p: "。", en: "The building isn't tall, let's <b>walk up</b>.", sub: "As in lesson 5: <span class=\"han\">来</span> moves toward the speaker, <span class=\"han\">去</span> away." },
      { lab: "站起来", step: 3, on: "s v d dir end", set: { s: ["他就", "tā jiù"], v: ["站", "zhàn"], d: ["起", "qǐ"], end: ["了", "le"] }, flag: { d: "起来" }, p: "。", en: "He <b>stood up</b> right away.", sub: "<span class=\"han\">起来</span> after a verb works the same way." },
      { lab: "走出教室去", step: 4, on: "s v d o dir end", set: { s: ["同学们都", "tóngxuémen dōu"], v: ["走", "zǒu"], d: ["出", "chū"], dir: ["去", "qù"], end: ["了", "le"] }, flag: { o: "place" }, p: "。", en: "The students have all <b>walked out of</b> the classroom.", sub: "A <b>place</b> goes before <span class=\"han\">来 / 去</span>." },
      { lab: "买回一些菜来", step: 5, on: "s v d o dir", set: { s: ["妈妈让我", "māma ràng wǒ"], v: ["买", "mǎi"], d: ["回", "huí"], o: ["一些菜", "yìxiē cài"] }, flag: { o: "thing" }, p: "。", en: "Mum asked me to <b>buy some vegetables and bring them back</b>.", sub: "A <b>thing</b> can go before <span class=\"han\">来</span>…" },
      { lab: "找出来一个本子", step: 5, on: "s v d dir end", set: { s: ["白家月", "Bái Jiāyuè"], v: ["找", "zhǎo"], d: ["出", "chū"], end: ["一个漂亮的本子", "yí ge piàoliang de běnzi"] }, flag: { end: "thing" }, p: "。", en: "Bai Jiayue <b>found and took out</b> a pretty notebook.", sub: "…or after it. Either order is fine for a thing." }
    ]
  });
  /* 动量补语（1） — number + 次 after the verb; a name or place can go on either side */
  VIS.cishu1 = () => formsVis("gv-cishu1", {
    all: [
      ["s", "我", "wǒ", ""],
      ["v", "去", "qù", ""],
      ["asp", "过", "guo", ""],
      ["o1", "北京", "Běijīng", "p"],
      ["cnt", "一次", "yí cì", "f"],
      ["o2", "北京", "Běijīng", "p"]
    ],
    forms: [
      { lab: "去过一次", step: 1, on: "s v asp cnt", flag: { cnt: "how many times" }, p: "。", en: "I've been there <b>once</b>.", sub: "Number + <span class=\"han\">次</span> goes right after the verb." },
      { lab: "再去一次", step: 1, on: "s v cnt", set: { s: ["我很想再", "wǒ hěn xiǎng zài"] }, flag: { cnt: "how many times" }, p: "。", en: "I really want to go <b>once more</b>.", sub: "The same shape with <span class=\"han\">再</span>: <span class=\"han\">再去一次</span>." },
      { lab: "去过一次北京", step: 2, on: "s v asp cnt o2", set: { s: ["安妮", "Ānnī"] }, flag: { cnt: "how many times", o2: "place" }, p: "。", en: "Annie has been to Beijing <b>once</b>.", sub: "A place name can go <b>after</b> <span class=\"han\">一次</span>…" },
      { lab: "去过北京一次", step: 2, on: "s v asp o1 cnt", set: { s: ["安妮", "Ānnī"] }, flag: { o1: "place", cnt: "how many times" }, p: "。", en: "Annie has been to Beijing <b>once</b>.", sub: "…or <b>before</b> it. Both orders are right." },
      { lab: "见了杨同乐两次", step: 3, on: "s v asp o1 cnt", set: { s: ["李文", "Lǐ Wén"], v: ["见", "jiàn"], asp: ["了", "le"], o1: ["杨同乐", "Yáng Tónglè"], cnt: ["两次", "liǎng cì"] }, flag: { o1: "name", cnt: "how many times" }, p: "。", en: "Li Wen met Yang Tongle <b>twice</b>.", sub: "A person's name can go <b>before</b> the <span class=\"han\">次</span> phrase…" },
      { lab: "见了两次杨同乐", step: 3, on: "s v asp cnt o2", set: { s: ["李文", "Lǐ Wén"], v: ["见", "jiàn"], asp: ["了", "le"], cnt: ["两次", "liǎng cì"], o2: ["杨同乐", "Yáng Tónglè"] }, flag: { cnt: "how many times", o2: "name" }, p: "。", en: "Li Wen met Yang Tongle <b>twice</b>.", sub: "…or <b>after</b> it, just like a place name." }
    ]
  });

  /* 动量补语（2） — a thing goes after the 次 phrase, a pronoun before it */
  VIS.cishu2 = () => formsVis("gv-cishu2", {
    all: [
      ["s", "我想再", "wǒ xiǎng zài", ""],
      ["v", "吃", "chī", ""],
      ["pro", "他", "tā", "p"],
      ["cnt", "一次", "yí cì", "f"],
      ["obj", "烤鸭", "kǎoyā", "p", "is-jade"]
    ],
    forms: [
      { lab: "吃一次烤鸭", step: 1, on: "s v cnt obj", flag: { cnt: "how many times", obj: "thing" }, p: "。", en: "I want to have roast duck <b>once more</b>.", sub: "A thing goes <b>after</b> the <span class=\"han\">次</span> phrase." },
      { lab: "喝一次奶茶", step: 1, on: "s v cnt obj", set: { v: ["喝", "hē"], obj: ["奶茶", "nǎichá"] }, flag: { cnt: "how many times", obj: "thing" }, p: "。", en: "I want to have bubble tea <b>once more</b>.", sub: "<span class=\"han\">奶茶</span> is a thing too, so it comes last." },
      { lab: "打两次电话", step: 1, on: "s v cnt obj", set: { s: ["我每个星期给家里", "wǒ měi ge xīngqī gěi jiāli"], v: ["打", "dǎ"], cnt: ["两次", "liǎng cì"], obj: ["电话", "diànhuà"] }, flag: { cnt: "how many times", obj: "thing" }, p: "。", en: "I phone home <b>twice</b> a week.", sub: "Thing after: <span class=\"han\">打两次电话</span>." },
      { lab: "找他一次", step: 2, on: "s v pro cnt", set: { s: ["我想", "wǒ xiǎng"], v: ["找", "zhǎo"] }, flag: { pro: "pronoun", cnt: "how many times" }, p: "。", en: "I want to go and see him <b>once</b>.", sub: "A pronoun goes <b>before</b> the <span class=\"han\">次</span> phrase." },
      { lab: "见了她两次", step: 2, on: "s v pro cnt", set: { s: ["我们", "wǒmen"], v: ["见了", "jiànle"], pro: ["她", "tā"], cnt: ["两次", "liǎng cì"] }, flag: { pro: "pronoun", cnt: "how many times" }, p: "。", en: "We saw her <b>twice</b>.", sub: "<span class=\"han\">她</span> comes before <span class=\"han\">两次</span>." },
      { lab: "来过这儿两次", step: 3, on: "s v pro cnt", set: { s: ["安妮", "Ānnī"], v: ["来过", "láiguo"], pro: ["这儿", "zhèr"], cnt: ["两次", "liǎng cì"] }, flag: { pro: "pronoun", cnt: "how many times" }, p: "。", en: "Annie has been here <b>twice</b>.", sub: "<span class=\"han\">这儿</span> is a pronoun, so it goes before <span class=\"han\">两次</span>." }
    ]
  });

  /* “有”字句（2） — 有 + number + measure word: reaching an amount */
  VIS.youshu = () => formsVis("gv-youshu", {
    all: [
      ["s", "你女儿今年", "nǐ nǚ'ér jīnnián", ""],
      ["you", "有", "yǒu", "m"],
      ["amt", "10岁", "shí suì", "f"],
      ["neg", "没", "méi", ""],
      ["v", "回国", "huí guó", "p"],
      ["le", "了", "le", ""],
      ["end", "吗", "ma", ""]
    ],
    forms: [
      { lab: "有10岁了吗", step: 1, on: "s you amt le end", flag: { amt: "amount" }, p: "？", en: "Is your daughter <b>ten</b> this year?", sub: "<span class=\"han\">有</span> + number + measure word: has she reached ten?" },
      { lab: "有8000块钱吗", step: 2, on: "s you amt end", set: { s: ["飞北京的机票", "fēi Běijīng de jīpiào"], amt: ["8000块钱", "bāqiān kuài qián"] }, flag: { amt: "price" }, p: "？", en: "Is a plane ticket to Beijing <b>as much as 8,000 yuan</b>?", sub: "Does the price reach 8,000? <span class=\"han\">没有，现在机票便宜。</span>" },
      { lab: "有30岁了吗", step: 2, on: "s you amt le end", set: { s: ["你男朋友今年", "nǐ nánpéngyou jīnnián"], amt: ["30岁", "sānshí suì"] }, flag: { amt: "age" }, p: "？", en: "Is your boyfriend <b>thirty</b> this year?", sub: "<span class=\"han\">没有，他今年29岁。</span> The amount isn't reached, so the answer is <span class=\"han\">没有</span>." },
      { lab: "有一年没回国", step: 3, on: "s you amt neg v le end", set: { s: ["你", "nǐ"], amt: ["一年", "yì nián"], end: ["吧", "ba"] }, flag: { amt: "time", v: "not done" }, p: "？", en: "It must be <b>a year</b> since you went home?", sub: "<span class=\"han\">有</span> + time + <span class=\"han\">没</span> + verb + <span class=\"han\">了</span>: a whole year without going back." },
      { lab: "有一个月没打电话", step: 3, on: "s you amt neg v le", set: { s: ["我", "wǒ"], amt: ["一个月", "yí ge yuè"], v: ["给家里打电话", "gěi jiāli dǎ diànhuà"] }, flag: { amt: "time", v: "not done" }, p: "。", en: "I haven't phoned home for <b>a month</b>.", sub: "The time has reached a whole month." }
    ]
  });

  /* A general-purpose visual for the later lessons: one sentence whose chips
     fold in and out as you move between forms.
       M.all   = [[key, zh, py, role, extraClass?, flag?], …]  every chip, in sentence order
       M.forms = [{ lab, step, on: "k1 k2 …", set?: {key: [zh, py]}, flag?: {key: text},
                    p: "。", en, sub?, hold? }, …]
     The last chip in M.all stays next to the final punctuation. */
  function formsVis(cls, M) {
    const last = M.all.length - 1;
    const mk = ([key, zh, py, r, x, fl], i) =>
      `<span class="g-chip g-fold c-${key}${x ? " " + x : ""}" data-k="${key}" data-r="${r || ""}"><span class="gv-flag"${fl ? "" : " hidden"}>${fl || ""}</span><span class="han">${zh}</span><span class="py">${py}</span></span>`;
    const body = M.all.map((c, i) => i === last ? "" : mk(c, i)).join("");
    const el = html(`<div class="gv gv-forms ${cls || ""}">
      <div class="g-sent is-lg">${body}<span class="g-nb">${mk(M.all[last], last)}<span class="g-punct han c-p">。</span></span></div>
      <p class="gv-en"></p>
      <p class="gv-sub"></p>
      ${M.forms.length > 1 ? switchRow(M.forms.map((f) => `<span class="han">${f.lab}</span>`)) : ""}
    </div>`);
    const sent = $(".g-sent", el), en = $(".gv-en", el), sub = $(".gv-sub", el), punct = $(".c-p", el);
    const C = {}; M.all.forEach(([key, zh, py, r, x, fl]) => { C[key] = { el: $(`[data-k="${key}"]`, el), zh, py, fl: fl || "" }; });
    const all = () => $$(".g-chip, .g-punct", sent);
    let onStep = null, was = {};
    const set = (k, quiet) => {
      const f = M.forms[k], on = {};
      f.on.split(/\s+/).forEach((x) => { on[x] = 1; });
      flip(all(), () => {
        for (const key in C) {
          const c = C[key], [zh, py] = (f.set && f.set[key]) || [c.zh, c.py], fl = (f.flag && f.flag[key] != null) ? f.flag[key] : c.fl;
          $(".han", c.el).textContent = zh; $(".py", c.el).textContent = py;
          const flag = $(".gv-flag", c.el); flag.textContent = fl; flag.hidden = !fl;
          c.el.classList.toggle("is-in", !!on[key]);
          c.el.classList.toggle("is-ghost", !!(f.ghost && f.ghost.split(/\s+/).includes(key)));
        }
        punct.textContent = f.p || "。";
      }, 460);
      en.innerHTML = f.en || ""; sub.innerHTML = f.sub || "";
      markSwitch(el, k);
      if (!quiet) for (const key in on) if (!was[key]) pop(C[key].el);
      was = on;
      onStep && onStep(f.step);
    };
    const r = runner(el);
    $$(".gv-switch button", el).forEach((b) => b.addEventListener("click", () => { r.stop(); App.sfx.tick(); set(+b.dataset.k); }));
    const at = (s) => { const i = M.forms.findIndex((f) => f.step === s); return i < 0 ? 0 : i; };
    return {
      el,
      prime() { onStep = null; was = {}; set(0, true); },
      goto(s, o) { onStep = o && o.onStep; r.stop(); was = {}; set(at(s), s === 1); },
      async play(o) {
        onStep = o && o.onStep; const ok = r.start();
        was = {}; set(0, true);
        for (let i = 0; i < M.forms.length; i++) {
          if (!(await wait(ok, M.forms[i].hold || 2500))) return;
          if (i + 1 < M.forms.length) set(i + 1);
        }
      }
    };
  }

  const visual = (p) => VIS[p.vis]();

  /* ======================================================================
     Quiz questions
     ====================================================================== */
  const head = (q, label) => `<div class="qz-kind"><span class="qz-kind-i">${App.expr.ICON.gap}</span>${label}<span class="qz-from">${q.showLesson ? `Lesson ${q.p.L.n} · ` : ""}${q.p.short}</span></div>`;
  const BLANK = `<span class="qz-blank"><span class="qz-blank-in">　</span></span>`;
  const dialogue = (q) => q.ctx.length ? `<div class="g-dlg">${q.ctx.map(([who, s]) => `<div class="g-dlg-line"><span class="g-dlg-who">${who}</span><p class="han">${s.replace("＿＿", BLANK)}</p></div>`).join("")}</div>` : "";
  const enHTML = (q) => (q.en || "").split(" · ").map((x) => `<span>${x}</span>`).join("");
  const reveal = (el) => el.classList.add("is-checked");

  /* "Show meaning" / "Show pinyin" switches above a quiz. Remembered across visits. */
  function quizTools(host) {
    const bar = html(`<div class="g-qtools" role="group" aria-label="Quiz help">
      <button class="meaning-toggle" type="button" data-k="showMeaning" title="Show the English of the dialogue"><span class="switch"></span>Show meaning</button>
      <button class="meaning-toggle" type="button" data-k="showPinyin" title="Show pinyin above the Chinese"><span class="switch"></span>Show pinyin</button>
    </div>`);
    const sync = () => $$("button", bar).forEach((b) => {
      const on = !!App.store.setting(b.dataset.k);
      b.setAttribute("aria-pressed", on);
      host.classList.toggle(b.dataset.k === "showMeaning" ? "g-show-en" : "g-show-py", on);
    });
    $$("button", bar).forEach((b) => b.addEventListener("click", () => { App.sfx.tick(); App.store.setting(b.dataset.k, !App.store.setting(b.dataset.k)); sync(); }));
    sync();
    host.before(bar);
    return bar;
  }

  /* Pick the words that fill the gap (or the one correct sentence). */
  function qPick(q, settle) {
    const opts = shuffle(q.opts.map((t, k) => ({ t, ok: k === 0 })));
    const el = html(`<div class="qz-q g-qz">
      ${head(q, q.ctx.length ? "Complete the dialogue" : "Pick the right sentence")}
      ${q.say ? `<p class="g-qz-say">${q.say}</p>` : ""}
      ${dialogue(q)}
      <div class="qz-opts g-opts${q.ctx.length ? "" : " is-sent"}${q.opts.some((o) => o.length > 4) ? " is-long" : ""}" role="group" aria-label="Answers"></div>
      <p class="g-qz-en muted">${enHTML(q)}</p>
    </div>`);
    const box = $(".qz-opts", el), blank = $(".qz-blank-in", el);
    const btns = opts.map((op, k) => {
      const b = html(`<button class="qz-opt"><kbd>${k + 1}</kbd><span class="han">${op.t}</span></button>`);
      b.addEventListener("click", () => choose(k));
      box.appendChild(b);
      return b;
    });
    let done = false;
    function choose(k) {
      if (done) return;
      done = true;
      const ok = opts[k].ok;
      btns.forEach((b, i) => { b.disabled = true; if (opts[i].ok) b.classList.add("is-right"); else if (i === k) b.classList.add("is-wrong"); else b.classList.add("is-dim"); });
      if (blank) {
        blank.textContent = q.opts[0];
        blank.parentElement.classList.add(ok ? "is-right" : "is-wrong");
        if (!ok) blank.parentElement.dataset.tried = opts[k].t;
        if (live(blank)) blank.animate([{ transform: "translateY(-10px) scale(1.2)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: SPRING });
      }
      reveal(el);
      if (ok) App.burstAt(blank || btns[k], 0.5);
      settle(ok, q.why);
    }
    return { el, key: (ev) => { const n = +ev.key; if (n >= 1 && n <= btns.length) { choose(n - 1); return true; } return false; } };
  }

  /* Tap the chunks in the right order. */
  function qOrder(q, settle, alive) {
    const parts = q.parts.map((s, i) => { const [zh, py] = s.split("|"); return { zh, py, i }; });
    const answer = parts.map((p) => p.zh).join("");
    let pool = shuffle(parts);
    while (pool.length > 1 && pool.every((p, i) => p.i === i)) pool = shuffle(parts);
    const el = html(`<div class="qz-q g-qz g-order">
      ${head(q, "Put it in order")}
      ${dialogue(q)}
      <div class="g-ord-line" aria-label="Your sentence"><span class="g-ord-ph">Tap the pieces in order</span></div>
      <div class="g-ord-pool" role="group" aria-label="Pieces"></div>
      <p class="g-qz-en muted">${enHTML(q)}</p>
    </div>`);
    const lineEl = $(".g-ord-line", el), poolEl = $(".g-ord-pool", el), ph = $(".g-ord-ph", el), blank = $(".qz-blank-in", el);
    const placed = [];
    const nodes = pool.map((p) => {
      const b = html(`<button class="g-chip g-piece" data-r=""><span class="han">${p.zh}</span><span class="py">${p.py}</span></button>`);
      b.part = p;
      b.addEventListener("click", () => (b.parentElement === lineEl ? back(b) : put(b)));
      poolEl.appendChild(b);
      return b;
    });
    let done = false;
    const sync = () => {
      ph.hidden = placed.length > 0;
      if (blank) blank.textContent = placed.length ? placed.map((b) => b.part.zh).join("") : "　";
    };
    function put(b) {
      if (done) return;
      const others = nodes.filter((n) => n !== b);
      flip([b, ...others], () => { lineEl.appendChild(b); placed.push(b); sync(); }, 380);
      App.sfx.tick();
      if (placed.length === parts.length) App.later(check, 380);
    }
    function back(b) {
      if (done) return;
      flip(nodes, () => { const i = placed.indexOf(b); placed.splice(i, 1); poolEl.appendChild(b); sync(); }, 380);
      App.sfx.tick();
    }
    function check() {
      if (done || !alive() || placed.length !== parts.length) return;
      done = true;
      const got = placed.map((b) => b.part.zh).join("");
      const ok = got === answer || (q.alts || []).includes(got);
      lineEl.classList.add(ok ? "is-right" : "is-wrong");
      if (blank) { blank.textContent = answer; blank.parentElement.classList.add(ok ? "is-right" : "is-wrong"); if (!ok) blank.parentElement.dataset.tried = got; }
      if (ok) App.burstAt(lineEl, 0.7);
      else {
        if (live(lineEl)) lineEl.animate([{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(7px)" }, { transform: "translateX(-4px)" }, { transform: "none" }], { duration: 420 });
        const fix = html(`<div class="g-ord-fix"><span class="muted">Answer</span><div class="g-sent is-sm">${parts.map((p) => chip({ zh: p.zh, py: p.py, r: "" })).join("")}</div></div>`);
        lineEl.after(fix);
      }
      reveal(el);
      settle(ok, q.why);
    }
    sync();
    return {
      el,
      key: (ev) => {
        if (ev.key === "Backspace" && placed.length) { back(placed[placed.length - 1]); return true; }
        const n = +ev.key, left = nodes.filter((b) => b.parentElement === poolEl);
        if (n >= 1 && n <= left.length) { put(left[n - 1]); return true; }
        return false;
      }
    };
  }

  /** A point's questions as quiz items: "practice" = its five, true = all, default = the two for the lesson quiz. */
  function questions(p, which) {
    const list = which === "practice" ? p.quiz.slice(0, 5) : which ? p.quiz : p.quiz.slice(0, 2);
    return list.map((q) => Object.assign({}, q, { p, render: q.t === "order" ? qOrder : qPick }));
  }
  const lessonQuestions = (L) => L.points.flatMap((p) => questions(p));

  /* ---------- landing-page row: example sentences assembling chip by chip ---------- */
  function showcase(host) {
    const alive = App.alive();
    const box = html(`<div class="g-show"><div class="g-show-cap"><span class="han"></span><small></small></div><div class="g-sent is-sm"></div><p class="g-show-en"></p></div>`);
    host.appendChild(box);
    const cap = $(".g-show-cap", box), sent = $(".g-sent", box), en = $(".g-show-en", box);
    let i = 0, run = 0;
    const list = POINTS.map((p) => ({ p, ex: p.examples[p.id === "pivot" ? 2 : p.id === "duo" ? 1 : 0] }));
    const loop = async () => {
      const my = ++run, ok = () => alive() && my === run;
      while (ok()) {
        const { p, ex } = list[i];
        $(".han", cap).textContent = p.short; $("small", cap).textContent = p.en;
        sent.innerHTML = chips(parse(ex.zh)); en.textContent = "";
        $$(".g-chip, .g-punct", sent).forEach((c, k) => pop(c, 80 + k * 110));
        await sleep(1200); if (!ok()) return;
        en.textContent = ex.en;
        await sleep(2600); if (!ok()) return;
        i = (i + 1) % list.length;
      }
    };
    App.whenVisible(host, loop);
    App.onCleanup(() => { run++; });
  }

  /* ---------- progress ---------- */
  function stats() {
    const st = App.store.state.grammar || {};
    const tried = LESSONS.filter((L) => st[L.n]).length;
    const perfect = LESSONS.filter((L) => st[L.n] && st[L.n].best === lessonQuestions(L).length).length;
    return { lessons: LESSONS.length, points: POINTS.length, tried, perfect };
  }

  App.grammar = { G, LESSONS, POINTS, rubyfy, quizTools, lesson, point, parse, chips, chip, formula, resultTable, example, visual, questions, lessonQuestions, showcase, stats };
})();
