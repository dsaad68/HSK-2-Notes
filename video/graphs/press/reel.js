// Fixed-time choreography. The same seek() drives previews, covers and exports.
const clamp = (x) => Math.min(1, Math.max(0, x));
const phase = (t, a, d) => clamp((t - a) / d);
function smooth(x) {
  return x * x * (3 - 2 * x);
}
const ease = (t, a, d) => smooth(phase(t, a, d));
const mix = (x, y, k) => x + (y - x) * k;
const sans = '"Helvetica Neue",Arial,sans-serif',
  serif = "Georgia,serif";
let hub, words, short, step, end, duration, guides;
const start = 3.5;
const titles = {
  包子: "steamed bun",
  书包: "schoolbag",
  同学: "classmate",
  学习: "to study",
  上学: "to go to school",
  开学: "start of term",
};
function label(str, x, y, size, style = "bold", font = sans, color = ink, max = 440, tracking = 0) {
  c.save();
  c.font = style + " " + size + "px " + font;
  c.fillStyle = color;
  c.textAlign = "center";
  c.textBaseline = "alphabetic";
  c.letterSpacing = tracking + "px";
  c.fillText(str, x, y, max);
  c.restore();
}
function hanzi(ch, x, y, size, color) {
  label(ch, x, y + size * 0.33, size, "600", "WenKai", color, 500);
}
function inkHub(x, y, size, p) {
  const h = window.HANZI_DATA[hub.h];
  group(x - size / 2, y - size / 2, size / 1024, 0, () => {
    c.translate(0, 900);
    c.scale(1, -1);
    h.s.forEach((s, i) => {
      const u = clamp(p * h.s.length - i),
        shape = new Path2D(s);
      if (u === 1) {
        path(shape, red, 0);
        return;
      }
      if (!u) return;
      c.save();
      c.clip(shape);
      const points = h.m[i],
        brush = new Path2D();
      let length = 0;
      points.forEach(([x, y], j) => {
        if (j) length += Math.hypot(x - points[j - 1][0], y - points[j - 1][1]);
        brush.lineTo(x, y);
      });
      c.setLineDash([u * length, length + 200]);
      path(brush, null, 215, red);
      c.restore();
    });
  });
}
// Paper fibres and the small voids in the printed ink stay put between frames.
const grain = document.createElement("canvas");
grain.width = 1080;
grain.height = 1920;
const g = grain.getContext("2d"),
  pixels = g.createImageData(1080, 1920);
let seed = 541;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
for (let i = 0; i < pixels.data.length; i += 4) {
  const white = rand() > 0.42;
  pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = white ? 255 : 24;
  pixels.data[i + 3] = rand() ** 2 * (white ? 36 : 14);
}
g.putImageData(pixels, 0, 0);
for (let i = 0; i < 16500; i++) {
  g.fillStyle = rand() > 0.5 ? "#fffbe945" : "#85441912";
  g.fillRect(rand() * 1080, rand() * 1920, rand() * 3, rand() * 2);
}
function signature(index = -1, progress = true, title = "HSK 2") {
  group(66, 137, 0.87, -0.08, () => {
    path("M-19 -13Q-7 -14 0 -7Q9 -13 19 -12L18 10Q7 9 0 15Q-8 9 -18 10Z", paper, 2.7);
    line("M0 -7V14 M-13 -6L-6 -4 M-13 0L-6 2 M6 -4L13 -6 M6 2L13 0", 2.4);
    path("M4 -11L4 0L8 -4L12 -3L12 -13Z", red, 0);
  });
  label(title, title === "HSK 2" ? 124 : 148, 144, 18, "bold", sans, ink, 130, 1.3);
  if (index < 0) label("普通话", 438, 145, 22, "600", "WenKai", ink, 110, 2);
  else {
    label(
      (index + 1 + "").padStart(2, "0") + " / " + String(words.length).padStart(2, "0"),
      435,
      144,
      17,
      "bold",
      sans,
      ink,
      98,
      1,
    );
    if (!progress) return;
    const length = 398 / words.length;
    for (let i = 0; i < words.length; i++)
      line("M" + (60 + length * i) + " 171h" + (length - 6), 3, i <= index ? red : "#d8cdb5");
  }
}
function flourish(x, y, w, k = 1) {
  group(x, y, w / 200, 0, () => {
    c.beginPath();
    c.rect(-5, -14, 210 * k, 33);
    c.clip();
    path("M0 5 Q76 -11 197 1 L200 4 Q87 0 6 10Z M47 10Q104 3 165 9 Q113 7 47 12Z", red, 0);
  });
}
function hook(t, cover = false) {
  const slide = ease(t, 1.64, 0.42);
  // Clear the headline before the steamer travels up into its place on the map.
  const titleExit = short ? ease(t, 1.49, 0.22) : slide;
  group(
    0,
    -50 * titleExit,
    1,
    0,
    () => {
      signature();
      if (short) {
        label("What connects", 263, 250, 59, "bold", sans, ink, 452, -2.8);
        label("these three?", 259, 320, 61, "italic bold", serif, red, 438, -2.6);
        flourish(250, 334, 176, cover ? 1 : ease(t, 0.06, 0.47));
      } else {
        label("One character.", 261, 250, 60, "bold", sans, ink, 449, -2.5);
        label("Twelve words.", 260, 321, 59, "italic bold", serif, red, 448, -2.6);
        flourish(72, 338, 202, cover ? 1 : ease(t, 0.06, 0.47));
      }
    },
    1 - titleExit,
  );
  if (!short) {
    art("学校", 222 - 170 * slide, 515, 1.43, -0.05, t, 1 - slide);
    art("学生", 368 + 140 * slide, 607, 1.2, 0.07, t, 1 - slide);
    return;
  }
  const pos = [
    [143, 451, 0.95, -0.13],
    [250, 630, 1.06, -0.07],
    [381, 446, 0.99, 0.12],
  ];
  pos.forEach(([x, y, s, r], i) => {
    const u = phase(t, 0.08 + i * 0.18, 0.42),
      jump = cover ? 0 : Math.sin(u * Math.PI);
    const [ex, ey, es] = mapPos[i];
    art(
      words[i].w,
      mix(x, ex, slide),
      mix(y, ey, slide) - jump * 9,
      mix(s, es, slide),
      r * (1 - slide) + jump * 0.08,
      t,
    );
  });
}
const mapPos = [
  [261, 156, 0.6],
  [122, 548, 0.8],
  [393, 545, 0.8],
];
function branches(k, full = false) {
  if (k <= 0) return;
  c.save();
  c.setLineDash([k * 110, 300]);
  line("M193 428Q157 434 139 465 M331 428Q368 433 385 461", 2.5);
  line(full ? "M261 343Q254 332 261 315" : "M261 334Q248 299 261 261", 2.5);
  c.restore();
  if (k > 0.82) {
    path("M137 452L135 470L153 463L141 462Z M371 456L389 467L385 449L381 459Z", ink, 0);
    group(261, full ? 310 : 256, 1, 0, () => path("M-11 13L1 0L6 17L0 11Z", ink, 0));
  }
}
function answer(t) {
  const p = ease(t, 1.78, 0.41),
    out = ease(t, 3.15, 0.35);
  if (t > 2.06 && short)
    mapPos.forEach(([x, y, s], i) => {
      if (i === 0) art(words[0].w, mix(x, 263, out), mix(y, 324, out), mix(s, 1.28, out), 0, t);
      else art(words[i].w, x + (i === 1 ? -150 : 150) * out, y, s, 0, t, 1 - out);
    });
  group(
    0,
    0,
    1,
    0,
    () => {
      if (short) branches(ease(t, 2.38, 0.54));
      else {
        label(hub.py, 263, 257, 38, "bold", sans, red);
        label("to study", 264, 622, 48, "italic", serif);
      }
      const size = short ? 134 : 276;
      inkHub(264, short ? 399 : 421, size, phase(t, 1.77, 1.03));
      if (short)
        group(
          0,
          0,
          1,
          0,
          () => {
            label(hub.py, 260, 503, 29, "bold", sans, red);
            label("bag", 260, 543, 29, "italic", serif);
          },
          ease(t, 2.55, 0.29),
        );
    },
    p * (short ? 1 - ease(t, 3.12, 0.26) : 1),
  );
}
function word(t, j) {
  const e = words[j],
    u = t - start - j * step;
  const enter = ease(u, -0.19, 0.38),
    leave = ease(u, step - 0.19, 0.38);
  if (enter === 0 || leave === 1) return;
  const x = 263;
  const scale = { 包子: 1.28, 面包: 1.39, 大学: 1.15, 学校: 1.24, 中学: 1.24, 上学: 1.25, 大学生: 1.28 };
  // Cut on the beat. A short arc settles each drawing without ghosting.
  if (u >= 0 && u < step) {
    const kick = Math.sin(Math.PI * phase(u, 0, 0.37));
    art(e.w, x, 324 - (j ? 6 * kick : 0), scale[e.w] || 1.32, j ? -0.044 * kick : 0, t);
    signature(j);
  }
  const count = e.py.length,
    size = count === 3 ? 108 : 129;
  const paired = !short && j < 6,
    added = paired && j % 2;
  for (let i = 0; i < count; i++) {
    const isHub = e.w[i] === hub.h;
    const before = added && i < 2,
      after = paired && !added && i < 2;
    if ((before && u < 0) || (after && u >= step)) continue;
    const stagger = ease(u, -0.04 + i * 0.045, 0.19);
    const alpha = (before ? 1 : stagger) * (after ? 1 : 1 - ease(u, step - 0.18, 0.14));
    if (!alpha) continue;
    const drift = before ? 1 - enter : after ? leave : 0;
    const sz = mix(size, before ? 129 : 108, drift);
    const xx = x + sz * (i - (count - 1) * 0.5) + ((before ? 1 : after ? -1 : 0) * drift * sz) / 2;
    const color = isHub ? red : ink;
    group(
      xx,
      before ? 0 : (1 - stagger) * 15,
      1,
      0,
      () => {
        label(e.py[i], 0, 484, 30, "bold", sans, color, sz - 3);
        hanzi(e.w[i], 0, 567, sz, color);
        if (added && i === 2) flourish(-38, 627, 78, ease(u, 0.26, 0.26));
      },
      alpha,
    );
  }
  group(
    0,
    10 * (1 - enter),
    1,
    0,
    () => {
      label(titles[e.w] || e.en, x, 698, short ? 47 : 38, "italic", serif, ink, 428, -1);
    },
    ease(u, 0.06, 0.17) * (1 - ease(u, step - 0.18, 0.17)),
  );
}
function smallWord(e, x, y, sz) {
  const n = e.w.length;
  for (let i = 0; i < n; i++) {
    const color = e.w[i] === hub.h ? red : ink,
      xx = x + (i - (n - 1) / 2) * sz;
    hanzi(e.w[i], xx, y, sz, color);
  }
}
function recap(t) {
  const u = t - end;
  if (short) {
    branches(ease(u, 0.09, 0.35), true);
    group(262, 405, ease(u, -0.13, 0.37), 0, () => {
      inkHub(0, 0, 126, 1);
      label(hub.py, 0, 104, 29, "bold", sans, red);
      label("bag", 0, 144, 29, "italic", serif);
    });
    mapPos.forEach(([x, y, s], i) => {
      const e = words[i],
        k = ease(u, -0.11 + i * 0.08, 0.33);
      art(e.w, x, y, s * k, 0, t);
      group(
        x,
        i === 0 ? 261 : 665,
        1,
        0,
        () => {
          label(e.py.join(" "), 0, i === 0 ? -29 : -32, 18, "bold", sans);
          smallWord(e, 0, 0, i === 0 ? 39 : 45);
          label(titles[e.w] || e.en, 0, i === 0 ? 39 : 47, 24, "italic", serif);
        },
        ease(u, 0.16 + i * 0.1, 0.26),
      );
    });
  } else {
    group(
      0,
      0,
      1,
      0,
      () => {
        inkHub(258, 151, 88, 1);
        label("xué", 164, 174, 25, "bold", sans, red);
        label("to study", 380, 174, 27, "italic", serif);
        line("M259 200L259 686", 2);
      },
      ease(u, -0.18, 0.33),
    );
    words.forEach((e, i) => {
      const row = Math.floor(i / 2),
        side = i % 2 ? 1 : -1;
      group(
        259,
        251 + row * 87,
        1,
        0,
        () => {
          line("M0 0h" + side * 30, 2);
          oval(0, 0, 4, 4, red);
          label(e.py.join(" "), side * 122, -23, 15, "bold", sans);
          smallWord(e, side * 122, 0, 34);
          label(titles[e.w] || e.en, side * 122, 35, 18, "italic", serif, ink, 190);
        },
        ease(u, 0.06 * row, 0.32),
      );
    });
  }
}
function seek(t, cover = false) {
  c.fillStyle = paper;
  c.fillRect(0, 0, 540, 960);
  if (t <= 2.06) hook(t, cover);
  if (t >= 1.64 && t < start) answer(t);
  if (t >= start && t < end) words.forEach((_, j) => word(t, j));
  if (t >= end) recap(t);
  c.drawImage(grain, 0, 0, 540, 960);
  if (guides) {
    c.strokeStyle = "red";
    c.lineWidth = 1;
    c.strokeRect(16, 108, 508, 629);
    c.strokeStyle = "blue";
    c.strokeRect(0, 120, 540, 720);
  }
}
window.Reel = {
  async boot({ data }) {
    await new Promise((ok, fail) => {
      const tag = document.createElement("script");
      tag.src = data;
      tag.onload = ok;
      tag.onerror = fail;
      document.body.appendChild(tag);
    });
    await document.fonts.load("600 64px WenKai", "包学");
    const hubs = HSK_VOCAB.hubs
      .filter((h) => ["包", "学"].includes(h.id))
      .map((h) => ({ ...h, words: h.leaves.length }));
    return { hubs, count: hubs.length };
  },
  setup(id, o) {
    hub = HSK_VOCAB.hubs.find((h) => h.id === id);
    short = id === "包";
    guides = o.guides;
    const order = short
      ? hub.leaves
      : "小学 小学生 中学 中学生 大学 大学生 学校 学生 同学 学习 上学 开学".split(" ");
    if (order.length !== hub.leaves.length || !hub.leaves.every((w) => order.includes(w)))
      throw Error("Graph changed: " + id);
    words = order.map((w) => HSK_VOCAB.words.find((e) => e.w === w));
    step = short ? 2 : 1.5;
    end = start + words.length * step;
    duration = end + (short ? 3 : 4.5);
    seek(0);
    return { words: words.length, duration };
  },
  seek,
  cover() {
    seek(1.25, true);
  },
};
