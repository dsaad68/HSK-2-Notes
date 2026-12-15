// Versions six and seven share the graph choreography. The watercolor stage
// supplies its own illustrations and title before this script loads.
(() => {
  const base = window.Reel;
  const edition = window.mapEdition;
  const drawIllustration = edition?.paint ?? art;
  const first = 1.9;
  const cx = 260;
  let interval, finish, length, progressive;

  function gloss(e) {
    return titles[e.w] || e.en;
  }

  function root(x, y, size, py, english, t) {
    // Leave the whole glyph visible while retracing its strokes in red.
    const trace = phase(t, 0.05, 1.14);
    if (trace < 1) group(0, 0, 1, 0, () => inkHub(x, y, size, 1), 0.7);
    inkHub(x, y, size, trace);
    label(hub.py, x, y - size * 0.56, py, "bold", sans, red);
    label(short ? "bag" : "to study", x, y + size * 0.51 + english * 0.75, english, "italic", serif);
  }

  // Draw a quadratic curve from the hub up to the moving arrowhead.
  function arrow(x, y, mx, my, ex, ey, p, active = false) {
    if (p <= 0) return;
    const ax = mix(x, mx, p),
      ay = mix(y, my, p);
    const bx = mix(mx, ex, p),
      by = mix(my, ey, p);
    const tx = mix(ax, bx, p),
      ty = mix(ay, by, p);
    const curve = new Path2D();
    curve.moveTo(x, y);
    curve.quadraticCurveTo(ax, ay, tx, ty);
    const color = active ? red : ink;
    path(curve, null, active ? 2.7 : 1.75, color);
    group(tx, ty, Math.min(p * 4, 1) * (active ? 1 : 0.86), Math.atan2(by - ay, bx - ax), () => {
      path("M3 0L-10 -5L-6 0L-10 5Z", color, 0);
    });
  }

  function opening(t, k, cover) {
    group(
      0,
      -16 * k,
      1,
      0,
      () => {
        label((short ? "3" : "12") + " Chinese words", cx, 215, 52, "bold", sans, ink, 448, -2.3);

        if (progressive && !cover) return;
        const examples = short ? words : [words[0], words[3], words[9]];
        for (let j = 0; j < examples.length; j++) {
          const side = j - 1,
            x = cx + side * 156;
          const u = Math.sin(Math.PI * phase(t, 0.08 + j * 0.17, 0.46));
          arrow(cx + side * 86, side ? 414 : 493, cx + side * 142, side ? 439 : 517, x, side ? 526 : 553, 1);
          drawIllustration(examples[j].w, x, 642 - Math.abs(side) * 32 - 7 * u, 0.65 + 0.015 * u, 0.065 * side, t);
        }
      },
      1 - k,
    );
  }

  // Six slots keep 学校 / 学生 and the school / student pairs facing
  // each other. In the smaller family the position of 包 determines the side.
  function slot(i) {
    if (short)
      return [
        [1, 0],
        [-1, -1],
        [-1, 1],
      ][i];
    return [i % 2 ? 1 : -1, Math.floor((i % 6) / 2) - 1];
  }

  function spread(t, offset, opacity, completed = 0) {
    if (opacity <= 0) return;
    const current = Math.floor((t - first + 1e-8) / interval);
    const count = short ? 3 : 6;
    const centerY = mix(350, 428, completed);
    const spacing = short ? mix(96, 151, completed) : 121;
    for (let i = offset; i < offset + count; i++) {
      const e = words[i],
        [side, row] = slot(i);
      const u = t - first - i * interval;
      if (progressive && u < 0) continue;
      const reveal = ease(u, 0.01, 0.28),
        active = i === current;
      const lit = ease(u, -0.04, 0.2) * (1 - ease(u, interval - 0.22, 0.22));
      const x = cx + side * (short ? 155 : 159),
        y = centerY + spacing * row;
      const port = cx + side * (short ? 58 : 54);
      const dest = x - side * (short ? 75 : 63);
      const focus = active && u >= 0;
      const scale = short ? mix(0.54, 0.65, completed) : 0.36;
      const baseline = y + (short ? 39 : 31) + completed * 19;
      const lift = (short ? 32 : 22) + (edition ? (short ? 7 : 3) : 0);
      const artY = y - lift * reveal - completed * 21;
      group(
        0,
        0,
        1,
        0,
        () => {
          const x1 = port,
            y1 = centerY + row * 23;
          const x2 = dest,
            y2 = y - row * 8;
          const ctrlX = row === 0 ? mix(port, dest, 0.5) : port + side * 27,
            ctrlY = mix(y1, y2, 0.16);
          if (!progressive || !focus) {
            group(0, 0, 1, 0, () => arrow(x1, y1, ctrlX, ctrlY, x2, y2, 1), 0.23 + 0.4 * reveal);
          }
          if (focus) arrow(x1, y1, ctrlX, ctrlY, x2, y2, ease(u, 0, 0.25), true);
          group(0, 0, 1, 0, () => {
            drawIllustration(e.w, x, artY - 3 * lit, scale * (1 + 0.07 * lit), 0, t);
          }, progressive ? reveal : 1);
          group(
            x,
            baseline + 6 * (1 - reveal),
            1,
            0,
            () => {
              smallWord(e, 0, 0, short ? 39 + completed * 4 : 31);
              if (short) {
                group(
                  0,
                  0,
                  1,
                  0,
                  () => {
                    label(e.py.join(" "), 0, -30, 17, "bold", sans);
                    label(gloss(e), 0, 42, 22, "italic", serif, ink, 154);
                  },
                  completed,
                );
              }
            },
            reveal,
          );
        },
        opacity,
      );
    }
  }

  function detail(t, index) {
    const u = t - first - index * interval;
    const a = ease(u, 0, 0.19) * (1 - ease(u, interval - 0.16, 0.16));
    if (a <= 0) return;
    const e = words[index],
      n = e.py.length;
    const size = n === 2 ? 78 : 65;
    group(
      0,
      0,
      1,
      0,
      () => {
        drawIllustration(e.w, 133, 635 + 9 * (1 - a), e.w === "大学" ? 0.79 : 0.86, -0.06 * (1 - a), t);
        const x = 353;
        for (let i = 0; i < n; i++) {
          const xx = x + (i - (n - 1) / 2) * size;
          const color = e.w[i] === hub.h ? red : ink;
          label(e.py[i], xx, 573, 22, "bold", sans, color, size - 3);
          hanzi(e.w[i], xx, 628, size, color);
        }
        const text = gloss(e),
          lineBreak = text.length > 16 ? text.lastIndexOf(" ") : -1;
        if (lineBreak < 0) label(text, x, 706, 30, "italic", serif, ink, 225, -0.65);
        else {
          label(text.slice(0, lineBreak), x, 694, 25, "italic", serif, ink, 225);
          label(text.slice(lineBreak + 1), x, 722, 25, "italic", serif, ink, 225);
        }
      },
      a,
    );
  }

  // The full index keeps the drawings beside every entry, including
  // words from the first six-branch spread.
  function indexPage(t, u) {
    const x = 259;
    group(
      0,
      0,
      1,
      0,
      () => {
        line("M259 204L259 688", 1.6);
        label(hub.py, 166, 163, 24, "bold", sans, red);
        label("to study", 372, 163, 26, "italic", serif);
      },
      ease(u, 0.15, 0.25),
    );
    words.forEach((e, i) => {
      const side = i % 2 ? 1 : -1,
        row = Math.floor(i / 2);
      const y = 253 + row * 87,
        p = ease(u, 0.21 + 0.043 * row, 0.28);
      group(
        x,
        y,
        1,
        0,
        () => {
          line("M0 0h" + side * 28, 1.6);
          oval(0, 0, 3.8, 3.8, red);
          const mid = side * 94;
          drawIllustration(e.w, side * 194, -8, 0.29, 0, t);
          label(e.py.join(" "), mid, -22, 14.5, "bold", sans, ink, 126);
          smallWord(e, mid, 0, 33);
          label(gloss(e), mid, 35, 17, "italic", serif, ink, 143);
        },
        p,
      );
    });
  }

  function draw(t, cover = false) {
    c.fillStyle = paper;
    c.fillRect(0, 0, 540, 960);
    const intro = ease(t, 1.28, 0.55),
      transition = ease(t, 1.25, 0.25);
    const done = ease(t, finish, 0.48),
      index = Math.floor((t - first + 1e-8) / interval);
    const exit = short ? done : ease(t, finish, 0.18);
    if (transition < 1) opening(t, transition, cover);
    if (t < first || (short && t >= finish)) signature(-1, false, edition?.title);
    else if (t < finish) signature(index, false, edition?.title);
    const mapIn = ease(t, 1.51, 0.37);
    if (short) spread(t, 0, mapIn, done);
    else {
      const halfway = first + 6 * interval;
      spread(t, 0, mapIn * (1 - ease(t, halfway - 0.21, 0.21)));
      spread(t, 6, ease(t, halfway, 0.22) * (1 - exit));
      if (t >= finish) indexPage(t, t - finish);
    }
    const hubY = mix(mix(365, 350, intro), short ? 428 : 150, done);
    const size = mix(mix(166, short ? 112 : 101, intro), short ? 127 : 84, done);
    if (short || !done) {
      const py = mix(29, 23, intro),
        en = mix(29, 23, intro);
      const a = short ? 1 : 1 - ease(t, finish, 0.13);
      group(0, 0, 1, 0, () => root(cx, hubY, size, py, en, t), a);
      if (!short && done > 0) group(0, 0, 1, 0, () => inkHub(cx, hubY, size, 1), 1 - a);
    } else inkHub(cx, hubY, size, 1);
    group(
      0,
      0,
      1,
      0,
      () => {
        line("M43 526H476", 1.2, "#b8ab91");
        path("M253 526L260 522L267 526L260 530Z", red, 0);
      },
      mapIn * (1 - exit),
    );
    if (index >= 0 && t < finish) detail(t, index);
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
    async boot(options) {
      const [info] = await Promise.all([base.boot(options), edition?.load()]);
      return info;
    },
    setup(id, options) {
      base.setup(id, options);
      progressive = !!options.progressive;
      interval = short ? 2.2 : 1.8;
      finish = first + interval * words.length;
      length = finish + (short ? 3 : 4.5);
      draw(0);
      return { duration: length, words: words.length };
    },
    seek: draw,
    cover() {
      draw(1.21, true);
    },
  };
})();
