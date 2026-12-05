/* ==========================================================================
   Grammar — overview, lesson page (one point at a time, then a quiz), review
   ========================================================================== */
(function () {
  "use strict";
  const { $, $$, html, shuffle, sleep } = App;
  const Gm = () => App.grammar;
  const best = (n) => ((App.store.state.grammar || {})[n] || null);
  // 1–19 in Chinese numerals: 一 … 十, 十一 … 十九
  const cnNum = (n) => { const D = "一二三四五六七八九十"; return n <= 10 ? D[n - 1] : "十" + D[n - 11]; };
  const lessonName = (L) => L.zh ? `<span class="han">${L.zh}</span>` : L.points.map((p) => `<span class="han">${p.short}</span>`).join('<span class="xl-sep">·</span>');

  const dots = (L) => {
    const b = best(L.n), total = Gm().lessonQuestions(L).length;
    if (!b) return "";
    return `<span class="xl-dots" aria-label="Best ${b.best} of ${total}">${Array.from({ length: total }, (_, k) => `<i class="${k < b.best ? "on" : ""}"></i>`).join("")}</span>`;
  };
  const pills = (cur) => App.lessonStepper(Gm().LESSONS.map((L) => L.n), cur, (n) => `#/grammar/${n}`);

  /* ======================================================================
     Overview
     ====================================================================== */
  App.views.gram = {
    section: "grammar",
    nav: "gram",
    title: "Grammar",
    render() {
      const { LESSONS, POINTS } = Gm(), st = Gm().stats();
      const next = LESSONS.find((L) => !best(L.n)) || LESSONS[0];
      const root = html(`<div class="page-gram">
        <section class="hero wrap g-hero">
          <div class="hero-grid">
            <div class="hero-copy">
              <h1 class="title-xl">${POINTS.length} sentence patterns from your textbook</h1>
              <p class="lede">The grammar notes from each textbook lesson. Watch each pattern build itself, read the textbook's examples, then answer questions taken from the textbook dialogues.</p>
              <div class="btn-row">
                <a class="btn btn-primary" href="#/grammar/${next.n}">${st.tried ? "Continue with" : "Start"} lesson ${next.n} ${App.icon.arrow}</a>
                <a class="btn" href="#/grammar/review">Mixed review</a>
              </div>
            </div>
            <div class="g-stage card" aria-label="Animated grammar patterns">
              <div class="g-stage-top"><span class="g-stage-name"></span><a class="g-stage-go" href="#/grammar">Open ${App.icon.arrow}</a></div>
              <div class="g-stage-vis"></div>
              <div class="g-stage-nav"><button class="ctrl" data-d="-1" aria-label="Previous pattern">${App.icon.prev}</button><span class="g-stage-n" aria-live="polite"></span><button class="ctrl" data-d="1" aria-label="Next pattern">${App.icon.next}</button></div>
            </div>
          </div>
        </section>

        ${LESSONS.map((L) => `
        <section class="section wrap">
          <div class="section-head reveal">
            <div><span class="eyebrow">Lesson ${L.n} · 第${cnNum(L.n)}课</span><h2 class="title-lg" style="margin-top:12px">${L.zh ? `<span class="han">${L.zh}</span>` : `Lesson ${L.n}`}</h2>${L.en ? `<p class="muted" style="margin-top:6px">${L.en}</p>` : ""}</div>
            <div class="g-lhead">${dots(L)}<a class="btn btn-sm" href="#/grammar/${L.n}">Study lesson ${L.n} ${App.icon.arrow}</a></div>
          </div>
          <div class="g-points">
            ${L.points.map((p, k) => `<a class="card g-pt reveal" href="#/grammar/${L.n}/${k + 1}" style="--d:${k * 60}ms">
              <div class="g-pt-top"><span class="g-pt-n">${k + 1}</span><span class="han g-pt-zh">${p.zh}</span></div>
              <h3 class="title-md">${p.en}</h3>
              ${p.formulas.map(Gm().formula).join("")}
              <div class="g-sent is-sm">${Gm().chips(Gm().parse(p.examples[0].zh))}</div>
              <p class="g-pt-en">${p.examples[0].en}</p>
            </a>`).join("")}
          </div>
        </section>`).join("")}
      </div>`);
      this.root = root;
      return root;
    },
    mounted() { this.stage($(".g-stage", this.root)); },

    /* Hero: play each pattern's visual in turn. */
    stage(el) {
      const alive = App.alive(), P = Gm().POINTS;
      const vis = $(".g-stage-vis", el), name = $(".g-stage-name", el), go = $(".g-stage-go", el), num = $(".g-stage-n", el);
      let i = 0, run = 0;
      $$(".g-stage-nav button", el).forEach((b) => b.addEventListener("click", () => { App.sfx.tick(); i = (i + +b.dataset.d + P.length) % P.length; loop(); }));
      const loop = async () => {
        const my = ++run, ok = () => alive() && my === run;
        while (ok()) {
          const p = P[i];
          num.textContent = `${i + 1} of ${P.length}`;
          name.innerHTML = `<span class="han">${p.zh}</span> ${p.en}`;
          go.href = `#/grammar/${p.L.n}/${p.i + 1}`;
          const v = Gm().visual(p);
          v.prime();
          vis.replaceChildren(v.el);
          v.el.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" });
          await sleep(200); if (!ok()) return;
          await v.play({});
          if (!ok()) return;
          await sleep(2600); if (!ok()) return;
          i = (i + 1) % P.length;
        }
      };
      App.whenVisible(el, loop);
      App.onCleanup(() => { run++; });
    }
  };

  /* ======================================================================
     Lesson — one grammar point at a time, then the quiz
     ====================================================================== */
  App.views.gramLesson = {
    section: "grammar",
    nav: "gram",
    title: (n) => `Lesson ${n} · Grammar`,
    render(n, start) {
      const { LESSONS } = Gm(), L = Gm().lesson(n);
      this.L = null;
      if (!L) return html(`<div class="wrap page-head"><span class="eyebrow">Grammar</span><h1 class="title-lg">Lesson ${n} isn't here yet</h1><p class="lede">So far the notes cover lessons ${LESSONS.map((x) => x.n).join(", ").replace(/, (\d+)$/, " and $1")}.</p><div class="btn-row" style="margin-top:24px"><a class="btn btn-primary" href="#/grammar">All lessons ${App.icon.arrow}</a></div></div>`);
      this.L = L;
      const i = LESSONS.indexOf(L), prev = LESSONS[i - 1], next = LESSONS[i + 1];
      const root = html(`<div class="page-xlesson page-glesson">
        <section class="wrap page-head xl-head">
          <div class="xl-head-row">
            <div>
              <h1 class="title-lg xl-title">${lessonName(L)}</h1>
              ${L.en ? `<p class="xl-en">${L.en}</p>` : ""}
            </div>
            ${pills(L.n)}
          </div>
        </section>
        <section class="wrap xs">
          <div class="xs-tabs" role="tablist" aria-label="Lesson steps">
            ${L.points.map((p, k) => `<button class="xs-tab${(best("p-" + p.id) || {}).best === 5 ? " is-mastered" : ""}" role="tab" data-i="${k}"><span class="xs-tab-n">${k + 1}</span><span class="han">${p.short}</span></button><span class="xs-tab-line" aria-hidden="true"></span>`).join("")}
            <button class="xs-tab" role="tab" data-i="${L.points.length}"><span class="xs-tab-n">${App.icon.check}</span>Quiz</button>
          </div>
          <div class="card xs-stage"></div>
        </section>
        <nav class="wrap x-pager">
          ${prev ? `<a class="x-pg" href="#/grammar/${prev.n}">${App.icon.prev}<span><small>Lesson ${prev.n}</small><b>${prev.points.map((p) => p.short).join(" · ")}</b></span></a>` : `<a class="x-pg" href="#/grammar">${App.icon.prev}<span><small>Overview</small><b>All lessons</b></span></a>`}
          ${next ? `<a class="x-pg is-next" href="#/grammar/${next.n}"><span><small>Lesson ${next.n}</small><b>${next.points.map((p) => p.short).join(" · ")}</b></span>${App.icon.next}</a>` : `<a class="x-pg is-next" href="#/grammar/review"><span><small>Finished?</small><b>Mixed review</b></span>${App.icon.next}</a>`}
        </nav>
      </div>`);
      this.root = root;
      this.next = next;
      this.cur = -1;
      this.seen = new Set();
      $$(".xs-tab", root).forEach((t) => t.addEventListener("click", () => { App.sfx.tick(); this.show(+t.dataset.i); }));
      App.onKey((ev) => {
        if (this.cur >= L.points.length) return false;
        if (ev.key === "ArrowRight") { this.show(this.cur + 1); return true; }
        if (ev.key === "ArrowLeft" && this.cur > 0) { this.show(this.cur - 1); return true; }
        return false;
      });
      const k0 = Math.min(Math.max((+start || 1) - 1, 0), L.points.length);
      this.show(k0);
      return root;
    },

    mounted() {
      const s = this.slide;
      if (this.L && s && s.v && s.v.layout) s.v.layout();
    },

    show(k) {
      const L = this.L, root = this.root, n = L.points.length;
      if (k < 0 || k > n || k === this.cur) return;
      const dir = k > this.cur ? 1 : -1;
      this.cur = k;
      this.seen.add(k);
      $$(".xs-tab", root).forEach((t) => {
        const i = +t.dataset.i;
        t.classList.toggle("is-on", i === k);
        t.classList.toggle("is-seen", this.seen.has(i) && i !== k);
        t.setAttribute("aria-selected", i === k);
      });
      const stage = $(".xs-stage", root);
      const live = stage.isConnected && stage.ownerDocument === document;
      const slide = k < n ? this.pointSlide(k) : this.quizSlide();
      this.slide = slide;
      const old = stage.firstElementChild;
      const enter = () => {
        stage.replaceChildren(slide.el);
        if (!live) return;
        slide.el.animate([{ opacity: 0, transform: `translateX(${dir * 26}px)` }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" });
        if (slide.v && slide.v.layout) slide.v.layout();
        const top = $(".xs-tabs", root).getBoundingClientRect().top;
        if (top < 70 || top > innerHeight * 0.6) $(".xs-tabs", root).scrollIntoView({ behavior: App.reduceMotion() ? "auto" : "smooth", block: "start" });
      };
      if (live && old && !App.reduceMotion()) {
        old.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-dir * 22}px)` }], { duration: 170, fill: "forwards" }).finished.then(enter).catch(enter);
      } else enter();
    },

    pbest(p) { return best("p-" + p.id); },

    pointSlide(k) {
      const L = this.L, p = L.points[k], n = L.points.length;
      const nextLabel = k < n - 1 ? `Next: <span class="han">${L.points[k + 1].short}</span>` : "Check yourself";
      const el = html(`<div class="xs-slide g-slide">
        <header class="g-slide-head">
          <span class="xs-count">Pattern ${k + 1} of ${n}</span>
          <div class="g-slide-title">
            <h2 class="title-md g-slide-en">${p.en}</h2>
            <span class="g-slide-zh"><span class="han py-font">${p.zh}</span></span>
          </div>
        </header>
        <section class="g-part g-pattern">
          <h3 class="g-h"><span class="g-h-n">1</span>The pattern</h3>
          <div class="g-pattern-box">
            <div class="g-formulas">${p.formulas.map(Gm().formula).join("")}</div>
            <p class="g-rule-text">${p.rule}</p>
            <div class="x-note">${App.icon.bulb}<span>${p.note}</span></div>
          </div>
          ${p.results ? `<h4 class="g-rt-h">Words that can be the result</h4>${Gm().resultTable(p.results)}` : ""}
        </section>
        <h3 class="g-h g-part-h"><span class="g-h-n">2</span>See it work <span class="muted">· the steps light up as it plays</span></h3>
        <div class="xs-body">
          <div class="xs-build g-build">
            <header class="xs-head"><span></span>
              <div class="x-card-actions"><button class="btn btn-sm btn-primary g-play" title="Play the steps">${App.icon.play}<span>Play</span></button></div>
            </header>
          </div>
          <ol class="xs-steps">${p.steps.map(([t, body], i) => `<li data-s="${i + 1}"><span class="xs-n">${i + 1}</span><div class="xs-text"><small>${t}</small><div>${body}</div></div></li>`).join("")}</ol>
        </div>
        <section class="g-part g-exs">
          <h3 class="g-h"><span class="g-h-n">3</span>From the textbook <span class="muted">· tap ${App.icon.speaker} to listen</span></h3>
          <ol class="g-ex-list">${p.examples.map(Gm().example).join("")}</ol>
        </section>
        <section class="g-part g-check">
          <h3 class="g-h"><span class="g-h-n">4</span>Check yourself <span class="muted">· five questions on <span class="han">${p.short}</span>${this.pbest(p) ? ` · best ${this.pbest(p).best}/5` : ""}</span></h3>
          <div class="x-quiz-host"></div>
        </section>
        <footer class="xs-foot">
          ${k > 0 ? `<button class="btn btn-ghost xs-prev">${App.icon.prev} <span class="han">${L.points[k - 1].short}</span></button>` : `<span></span>`}
          <span class="xs-keys muted"><kbd>←</kbd><kbd>→</kbd> patterns</span>
          <button class="btn btn-primary xs-next">${nextLabel} ${App.icon.arrow}</button>
        </footer>
      </div>`);
      Gm().rubyfy($(".g-pattern-box", el));
      const v = Gm().visual(p);
      v.prime();
      $(".g-build", el).appendChild(v.el);
      const steps = $$(".xs-steps li", el);
      const onStep = (s) => steps.forEach((li) => {
        const x = +li.dataset.s;
        li.classList.toggle("is-on", x === s);
        li.classList.toggle("is-done", x < s);
      });
      onStep(0);
      const playOpts = { onStep };
      const nextP = k < n - 1;
      Gm().quizTools($(".g-check .x-quiz-host", el));
      App.expr.quiz($(".g-check .x-quiz-host", el), Gm().questions(p, "practice"), {
        nextHref: `#/grammar/${L.n}/${k + 2}`,
        nextLabel: nextP ? `Next: ${L.points[k + 1].short}` : "Lesson quiz",
        perfectMsg: "Perfect! You've got this pattern.",
        retryMsg: "Read the pattern and the examples again, then try once more.",
        onDone: (score, total) => App.store.recordGrammar("p-" + p.id, score, total)
      });
      // tap a step to jump straight to it
      steps.forEach((li) => {
        li.tabIndex = 0; li.setAttribute("role", "button");
        const go = () => { App.sfx.tick(); v.goto(+li.dataset.s, playOpts); };
        li.addEventListener("click", go);
        li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      });
      const playBtn = $(".g-play", el);
      playBtn.addEventListener("click", () => {
        App.sfx.tick();
        playBtn.classList.replace("btn-primary", "btn-ghost");
        playBtn.innerHTML = `${App.icon.replay}<span>Replay</span>`;
        v.play(playOpts);
      });
      $(".xs-next", el).addEventListener("click", () => { App.sfx.tick(); this.show(k + 1); });
      const pv = $(".xs-prev", el);
      if (pv) pv.addEventListener("click", () => { App.sfx.tick(); this.show(k - 1); });
      return { el, v, playOpts };
    },

    quizSlide() {
      const L = this.L, root = this.root, next = this.next, n = L.points.length;
      const qs = Gm().lessonQuestions(L);
      const el = html(`<div class="xs-slide xs-quiz">
        <header class="xs-head">
          <div class="xs-title"><span class="xs-count">Check yourself</span><h3 class="title-md">${qs.length} questions from the textbook dialogues</h3></div>
          <p class="muted xs-quiz-help">Two for each pattern. Keys: <kbd>1</kbd>–<kbd>5</kbd> answer, <kbd>Backspace</kbd> undo, <kbd>Enter</kbd> next.</p>
        </header>
        <div class="x-quiz-host"></div>
        <footer class="xs-foot"><button class="btn btn-ghost xs-prev">${App.icon.prev} <span class="han">${L.points[n - 1].short}</span></button><span></span><span></span></footer>
      </div>`);
      $(".xs-prev", el).addEventListener("click", () => { App.sfx.tick(); this.show(n - 1); });
      Gm().quizTools($(".x-quiz-host", el));
      App.expr.quiz($(".x-quiz-host", el), qs, {
        nextHref: next ? `#/grammar/${next.n}` : "#/grammar/review",
        nextLabel: next ? `Lesson ${next.n}` : "Mixed review",
        perfectMsg: "Perfect! Every pattern in the right place.",
        retryMsg: "Have another look at the patterns above, then try again.",
        onDone: (score, total) => {
          App.store.recordGrammar(L.n, score, total);
        }
      });
      return { el };
    }
  };

  /* ======================================================================
     Cheat sheet — every pattern on one page: name, formula, one example
     ====================================================================== */
  // lower-case and without tone marks, so "bi duo" finds "bǐ … duō"
  const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/<[^>]+>/g, " ").toLowerCase();
  // the patterns grouped by what they do, not by lesson; every point id appears exactly once
  const SHEET_GROUPS = [
    { en: "Comparison", zh: "比较", py: "bǐjiào", desc: "Saying one thing is more, less or the most.",
      ids: ["bi1", "bi2", "bide", "biobj", "biduo", "binum", "bidian", "meiyou", "zui"] },
    { en: "Result and manner", zh: "结果 · 状态", py: "jiéguǒ · zhuàngtài", desc: "What comes after the verb: how it ended, how well it went.",
      ids: ["result", "zhuang1", "zhuang2"] },
    { en: "Direction", zh: "趋向", py: "qūxiàng", desc: "Which way the action moves: towards you, away, up, in.",
      ids: ["qulai1", "qulai2", "fuhequ"] },
    { en: "Time, times and amounts", zh: "时间 · 数量", py: "shíjiān · shùliàng", desc: "How long, how many times, how far, roughly how many.",
      ids: ["shiliang", "cishu1", "cishu2", "duo", "youshu", "li"] },
    { en: "When the action happens", zh: "动态", py: "dòngtài", desc: "Done before, still going on, already, about to happen.",
      ids: ["guo", "zhe1", "zhe2", "doule", "jiuyao"] },
    { en: "Doubling", zh: "重叠", py: "chóngdié", desc: "Saying a verb or an adjective twice.",
      ids: ["redup1", "redup2", "adjredup"] },
    { en: "Describing with 的 and 地", zh: "的 · 地", py: "de · de", desc: "Words that describe a noun or an action.",
      ids: ["attr", "dephrase", "dede"] },
    { en: "Linking two clauses", zh: "复句", py: "fùjù", desc: "Because, although, as soon as.",
      ids: ["yinwei", "suiran", "yijiu"] },
    { en: "Questions, suggestions and tone", zh: "语气", py: "yǔqì", desc: "Guessing, choosing, suggesting, exclaiming.",
      ids: ["ba", "xuanze", "haishi", "duoexcl", "shenmede"] },
    { en: "Sentence patterns", zh: "句式", py: "jùshì", desc: "Whole-sentence shapes: 是……的, 请 someone to, giving, what is where.",
      ids: ["shide", "pivot", "zhuwei", "songgei", "cunxian"] }
  ];
  App.views.gramSheet = {
    section: "grammar",
    nav: "gram-sheet",
    title: "Cheat sheet · Grammar",
    render() {
      const { LESSONS, POINTS } = Gm();
      const where = {};
      LESSONS.forEach((L) => L.points.forEach((p, k) => { where[p.id] = { L, p, k }; }));
      // the example as one plain sentence in the pinyin font; only the pattern's own words are coloured
      const say = (zh) => Gm().parse(zh).map((t) => t.punct ? `<span class="gs-p">${t.zh}</span>` : `<span class="han py-font"${t.r ? ` data-r="${t.r}"` : ""}>${t.zh}</span>`).join("");
      const row = (g, { L, p, k }) => {
        const ex = p.examples[0];
        const q = fold([g.en, g.zh, p.zh, p.en, p.short, ex.zh.replace(/\|/g, " "), ex.en, p.formulas.map((f) => f.parts.map((x) => x[0]).join(" ")).join(" ")].join(" "));
        return `<a class="gs-row" href="#/grammar/${L.n}/${k + 1}" data-q="${q.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">
          <div class="gs-name"><span class="gs-n">${L.n}.${k + 1}</span><span class="gs-en">${p.en}</span><span class="han gs-tb">${p.zh}</span></div>
          <div class="gs-fx">${p.formulas.map(Gm().formula).join("")}</div>
          <div class="gs-ex"><p class="gs-say" lang="zh">${say(ex.zh)}</p><p class="gs-say-en">${ex.en}</p></div>
        </a>`;
      };
      const root = html(`<div class="page-gsheet">
        <section class="wrap page-head">
          <h1 class="title-lg">Cheat sheet <span class="zh-sub">语法表</span></h1>
          <p class="lede">All ${POINTS.length} HSK 2 patterns, grouped by what they do, each with its formula and one example. The number shows the lesson it comes from; open a row for the full pattern.</p>
          <div class="gs-tools">
            <label class="vg-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
              <input type="search" placeholder="Filter: 比, le, comparison…" aria-label="Filter the patterns" autocomplete="off" spellcheck="false"></label>
            <button class="btn btn-sm gs-print" type="button">Print</button>
            <span class="gs-count muted" aria-live="polite"></span>
          </div>
        </section>
        <section class="wrap gs-body">
          <nav class="gs-jump" aria-label="Groups">${SHEET_GROUPS.map((g, i) => `<a href="#gs-${i}" data-jump="${i}"><span class="han">${g.zh}</span><span class="gs-jn">${g.ids.length}</span><span class="gs-je">${g.en}</span></a>`).join("")}</nav>
          ${SHEET_GROUPS.map((g, i) => `<div class="gs-lesson" id="gs-${i}">
            <h2 class="gs-lh"><span class="gs-ln">${g.en}</span><span class="han">${g.zh}</span><span class="gs-len">${g.desc}</span></h2>
            ${g.ids.filter((id) => where[id]).map((id) => row(g, where[id])).join("")}
          </div>`).join("")}
          <p class="gs-empty muted" hidden>No pattern matches that. Try a character, pinyin without tones, or an English word.</p>
        </section>
      </div>`);
      const input = $(".vg-search input", root), count = $(".gs-count", root), empty = $(".gs-empty", root);
      const filter = () => {
        const words = fold(input.value).trim().split(/\s+/).filter(Boolean);
        let shown = 0;
        $$(".gs-lesson", root).forEach((sec) => {
          let any = 0;
          $$(".gs-row", sec).forEach((r) => { const ok = words.every((w) => r.dataset.q.includes(w)); r.hidden = !ok; any += ok; });
          sec.hidden = !any; shown += any;
        });
        empty.hidden = shown > 0;
        count.textContent = words.length ? `${shown} of ${POINTS.length}` : "";
      };
      input.addEventListener("input", filter);
      // in-page jumps: the hash is the router's, so scroll by hand
      $(".gs-jump", root).addEventListener("click", (e) => {
        const a = e.target.closest("a[data-jump]"); if (!a) return;
        e.preventDefault();
        $(`#gs-${a.dataset.jump}`, root).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      });
      $(".gs-print", root).addEventListener("click", () => window.print());
      return root;
    }
  };

  /* ======================================================================
     Mixed review
     ====================================================================== */
  App.views.gramReview = {
    section: "grammar",
    nav: "gram-review",
    title: "Review · Grammar",
    render() {
      const P = Gm().POINTS;
      const root = html(`<div class="page-xreview">
        <section class="wrap page-head">
          <span class="eyebrow">Grammar · Review</span>
          <h1 class="title-lg">Mixed review <span class="zh-sub">复习</span></h1>
          <p class="lede">Ten questions covering all ${P.length} patterns, in a new random order every round.</p>
        </section>
        <section class="wrap section" style="padding-top:28px"><div class="x-quiz-host"></div></section>
      </div>`);
      const host = $(".x-quiz-host", root);
      Gm().quizTools(host);
      const round = () => {
        // every pattern at least once, then fill up to ten
        const per = shuffle(P).map((p) => shuffle(Gm().questions(p, true)));
        const picked = per.map((qs) => qs[0]);
        const rest = shuffle(per.flatMap((qs) => qs.slice(1)));
        const qs = shuffle(picked.concat(rest.slice(0, 10 - picked.length))).map((q) => Object.assign(q, { showLesson: true }));
        App.expr.quiz(host, qs, { restart: round, nextHref: "#/grammar", nextLabel: "All lessons", perfectMsg: "Perfect! Every pattern in the right place.", retryMsg: "Go back to the lessons for the patterns you missed, then try again." });
      };
      round();
      return root;
    }
  };
})();
