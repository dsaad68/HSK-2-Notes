// Original spot illustrations. Positions in a 240 × 210 print block.
const c = document.querySelector("canvas").getContext("2d", { alpha: false });
c.scale(2, 2);
c.lineJoin = c.lineCap = "round";
const ink = "#162732",
  red = "#cb3925",
  gold = "#ffb535",
  teal = "#2b938d",
  dark = "#116266",
  pale = "#fff1ce",
  white = "#fffcef",
  peach = "#ffcb92",
  paper = "#faf3df",
  ochre = "#c06827";
function group(x, y, s, r, draw, opacity = 1) {
  if (opacity <= 0 || s <= 0) return;
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(s, s);
  c.globalAlpha *= opacity;
  draw();
  c.restore();
}
function path(d, fill = null, width = 3, color = ink) {
  const p = typeof d === "string" ? new Path2D(d) : d;
  if (fill) {
    c.fillStyle = fill;
    c.fill(p);
  }
  if (width) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke(p);
  }
  return p;
}
function line(d, width = 2, color = ink) {
  path(d, null, width, color);
}
function oval(x, y, w, h, fill = ink, stroke = 0, r = 0) {
  const p = new Path2D();
  p.ellipse(x, y, w, h, r, 0, Math.PI * 2);
  path(p, fill, stroke);
}
function dots(d, color = ink, gap = 4, r = 0.85) {
  c.save();
  c.clip(new Path2D(d));
  c.beginPath();
  for (let y = 0; y < 214; y += gap)
    for (let x = (y % (gap * 2)) / 2; x < 242; x += gap) {
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, Math.PI * 2);
    }
  c.fillStyle = color;
  c.fill();
  c.restore();
}
function ground(w = 86) {
  oval(124, 184, w, 8, "#e7d9bb");
  line("M45 181 Q88 184 205 180 M74 186L138 185 M183 185l10 -1", 1.6);
}
function rays(x, y, s = 1) {
  group(x, y, s, 0, () => path("M0 0 L6 -23 L10 -22 Z M8 4 L26 -13 L29 -9 Z M12 11 L35 7 L34 11 Z", red, 0));
}
function bun(t) {
  ground(94);
  // Bamboo steamer with curved hoops and woven fastening.
  path("M22 121L26 163C33 195 208 191 214 158L218 118Z", gold, 3.8);
  path("M23 127Q107 177 218 123L215 143Q121 184 25 144Z", "#e58b2f", 0);
  dots("M161 145L217 120L214 161L162 183Z", ochre, 3.3, 1);
  line("M25 154C51 186 195 184 215 150 M27 161C46 191 189 191 212 158", 1.7);
  line("M47 148q18 8 38 9 M68 157l21 4 M152 162l33 -8 M33 147l5 3 M100 171l29 1", 1.2, ochre);
  for (const x of [49, 54, 164, 169]) line("M" + x + " " + (x < 60 ? 144 : 151) + "l1 18", 2.4);
  oval(120, 119, 99, 34, gold, 3.5);
  oval(120, 118, 90, 27, ochre, 2.4);
  path("M40 118L80 96L202 117L162 143L96 144L54 136Z", white, 1.8);
  group(0, -2 * Math.sin(t * 4), 1, 0, () => {
    path(
      "M103 52Q106 43 118 50Q130 40 136 52Q147 50 150 61C218 86 205 143 122 143C43 146 20 101 81 67Q87 55 103 52Z",
      white,
      3.5,
    );
    path("M56 96Q57 125 116 125Q174 124 169 79Q211 126 151 139Q56 150 56 96", "#f6d79e", 0);
    dots("M58 104Q117 157 185 92Q196 140 126 141Q66 143 58 104", ochre, 3.6, 0.7);
    path(
      "M106 58Q119 64 135 54Q123 72 106 58 M99 58Q63 80 75 107Q76 81 99 58 M106 62Q85 81 94 109Q93 86 106 62 M116 66Q109 83 120 98Q114 84 116 66 M128 64Q146 76 147 106Q155 82 128 64 M144 62Q164 73 171 96Q174 76 144 62",
      ink,
      0,
    );
    line("M81 67l9 -3 M103 52l5 4 M119 50l-1 5 M134 52l-3 3 M68 112l5 5 M167 117l6 -6", 1.8);
  });
  for (let k = 0; k < 3; k++) {
    const u = (t * 0.85 + k * 0.32) % 1;
    group(
      94 + 26 * k,
      47 - u * 11 - (k === 1 ? 10 : 0),
      1,
      0,
      () => {
        const a = 5 * Math.sin(6 * u);
        line("M0 0 C" + a + " -10 " + (-a - 3) + " -14 2 -22", 2.8, dark);
      },
      Math.sin(u * Math.PI),
    );
  }
}
function bread(t) {
  ground(104);
  path(
    "M22 103Q13 78 39 61L120 26Q145 15 162 33Q191 24 198 47Q227 49 222 80L214 135Q213 143 166 156L117 177L36 166Z",
    gold,
    3.6,
  );
  path("M94 133Q164 120 221 74L214 136L110 177Z", "#dc792b", 0);
  dots("M91 125L219 73L213 136L109 173Z", "#983b1a", 4, 1);
  line("M162 33Q151 37 148 45 M198 47Q188 46 182 54 M215 85L207 134L140 158 M143 27Q129 27 120 32", 2);
  for (let i = 0; i < 3; i++)
    group(38 + i * 31, 0 - i * 13, 1, 0, () => {
      path("M0 61Q25 37 50 55Q78 48 89 78Q97 92 85 109L78 172L5 168Z", gold, 2.6);
      path("M7 64Q22 52 38 56Q9 59 1 77M51 58Q76 56 81 80Q68 63 51 58", pale, 0);
      line("M83 116l-3 26 M79 152l-1 6", 1.4, ochre);
    });
  group(77, 172, 1, -0.14 - 0.13 * (1 - Math.cos(t * 3)), () => {
    path(
      "M-49 -70C-66 -94 -39 -131 -5 -119C19 -136 56 -109 43 -77L42 -7Q39 6 22 5L-43 1Q-53 0 -49 -23Z",
      gold,
      3.8,
    );
    path("M-41 -74C-56 -97 -32 -121 -4 -111C16 -124 46 -104 35 -78L34 -10Q33 -3 25 -4L-41 -7Z", pale, 2, ochre);
    dots("M-41 -72Q-29 -27 33 -48L33 -6L-41 -9Z", "#df9743", 4, 0.77);
    for (const [x, y, w] of [
      [-25, -92, 3],
      [-32, -84, 1],
      [19, -83, 3],
      [-16, -32, 2],
      [9, -64, 2],
      [21, -21, 2],
      [-29, -55, 2],
      [1, -100, 1],
      [14, -32, 1],
    ])
      oval(x, y, w, w * 1.35, "#d79041", 0, 0.45);
  });
  for (const [x, y] of [
    [180, 173],
    [188, 181],
    [196, 166],
    [27, 182],
    [161, 183],
  ])
    oval(x, y, 3, 2, gold, 1.2, -0.4);
}
function bag(t) {
  ground(84);
  path("M160 65C202 30 242 154 179 169L171 158C220 134 194 59 167 78Z", dark, 4);
  path("M92 44Q93 3 133 18Q145 21 146 44L134 46Q133 15 108 30L104 44Z", gold, 3.4);
  path("M59 81Q58 27 131 33Q184 31 186 83L194 159Q195 184 128 183L53 177Z", dark, 4);
  dots("M136 39Q180 40 186 92L193 169L144 184Z", ink, 4, 1);
  path("M45 159L48 86Q48 35 103 36Q156 35 159 84L165 166Q165 187 107 185L67 183Q42 182 45 159Z", teal, 3.8);
  line("M55 108L57 75Q64 41 102 44Q149 43 151 87L153 110", 2.4);
  line("M65 70Q74 50 97 51 M110 51l7 1", 2, pale);
  path("M43 149Q120 157 164 151L165 171Q166 190 59 182Q42 180 43 149", ochre, 3);
  path("M166 107L176 70L185 73L178 110Z", red, 2.5);
  path("M176 111L195 77L202 66L200 80L186 118Z", gold, 2.4);
  path("M162 111L196 104L199 153Q196 168 165 166Z", teal, 3);
  line("M164 119l31 -7 M182 161l8 -10 M189 159l5 -7");
  path("M50 127Q49 113 68 111L133 111Q149 111 149 126L149 161Q145 174 60 167Q49 166 50 151Z", dark, 3.5);
  path("M46 131Q46 118 60 118L127 117Q141 117 141 130L141 161Q141 174 56 168Q46 167 46 156Z", teal, 2.8);
  dots("M47 129H139L140 141L48 146Z", dark, 3.6, 1);
  line("M48 132Q93 136 139 131", 3);
  group(118, 132, 1, 0.28 * Math.sin(t * 4), () => path("M-2 0L-5 17Q0 21 4 17L2 0Z", gold, 2));
  path("M89 67L112 67L112 92L89 92Z", pale, 2.5);
  path("M96 72L96 86L100 82L105 86L105 72Z", red, 0);
  line("M156 73l5 11 M161 70l5 11 M166 68l5 11 M49 91l-6 13l7 3l2 -14", 2);
}
function school(t, level = 1) {
  ground(110);
  const roof = [gold, red, teal][level],
    top = 84 - level * 13;
  for (let i = 0; i < 2; i++)
    group(i ? 240 : 0, 0, 1, 0, () => {
      if (i) c.scale(-1, 1);
      path("M28 181L28 84H108V182Z", pale, 3);
      path("M18 90L38 66L100 67L96 91Z", roof, 3);
      dots("M32 92H80V103H32Z", ochre);
      for (let n = 0; n < 2; n++)
        for (let m = 0; m < 2; m++)
          group(40 + n * 23, 108 + m * 35, 1, 0, () => {
            path("M0 0H13V21H0Z", teal, 2.4);
            line("M0 8H13 M-2 22H16", 2.5);
          });
      path("M14 167Q-1 135 15 119Q31 117 28 148Q37 176 14 167", teal, 2.6);
      line("M19 143L19 183 M17 155L12 148 M19 159L24 150", 2.5);
    });
  line("M120 " + (top - 32) + "v-35", 3);
  group(120, top - 66, 1, 0.05 * Math.sin(t * 5), () => {
    path("M0 0 Q11 -5 22 0 T47 1 L45 21 Q33 25 21 20 T0 20Z", red, 2);
    oval(10, 9, 3.8, 3.8, gold);
  });
  path("M80 181 V" + top + "L120 " + (top - 34) + "L160 " + top + "V181Z", white, 3);
  group(120, top, 1, 0, () => {
    path("M-49 2L0 -39L49 2L44 9L0 -26L-44 10Z", roof, 3);
    oval(0, 8, 19, 19, white, 3);
    line("M0 -5V8L10 11", 2.8);
    for (let i = 0; i < 4; i++) group(0, 8, 1, (i * Math.PI) / 2, () => line("M0 -16v2"));
  });
  path("M97 177V144C97 118 143 118 143 144V177Z", dark, 3);
  line("M120 129V174 M114 153v6 M126 153v6", 2, pale);
  path("M86 180V173H154V180L163 186H78Z", pale, 3);
  line("M87 180H153", 1.3);
}
function student(t, level = 0) {
  const color = [gold, teal, dark][level],
    cap = level === 2;
  path("M36 178Q39 130 102 130L141 129Q199 131 203 174Q126 207 36 178Z", color, 3.4);
  dots("M36 178L52 147Q77 177 169 143L201 175Q121 205 36 178Z", ink, 4, 0.85);
  path("M87 130L118 163L155 132L140 118H97Z", white, 3);
  path("M104 136L119 149L134 135L126 165H111Z", red, 2);
  group(118, 87, 1, Math.sin(t * 2.7) * 0.055, () => {
    path("M-59 8Q-77 -48 -28 -60Q49 -87 62 -22L59 19L-58 21Z", ink);
    path(
      "M-51 -6C-91 -28 -77 21 -52 15C-48 61 47 62 52 13C81 21 84 -27 52 -9L49 -31Q28 -50 2 -41L-42 -34Z",
      peach,
      3.3,
    );
    path("M-56 -2Q-22 -8 -12 -32L-12 -17Q8 -18 23 -39L49 -12L55 -8L49 -39L-10 -52L-46 -41Z", ink, 1);
    for (const x of [-23, 23]) {
      oval(x * 1.52, 16, 8, 4, "#ec815b");
      if ((t + 0.1) % 2.8 < 0.12) line("M" + (x - 4) + " 4h8", 3);
      else oval(x, 3, 3.3, 5.6);
      if (level === 1) oval(x, 2, 18, 16, null, 2.6);
    }
    if (level === 1) line("M-5 1Q0 -2 5 1 M-42 0L-56 -5 M42 0L55 -5", 2.4);
    line("M-8 22Q0 30 10 21 M-2 8l-3 5l5 1", 2.2);
    if (cap) {
      path("M-78 -55L-4 -80L81 -57L1 -35Z", ink, 3);
      line("M1 -55L66 -52L68 -24", 2.5, gold);
      path("M68 -28L63 -11L73 -12Z", gold, 1.5);
    } else if (!level) {
      path("M-56 -31Q-45 -77 4 -68Q55 -69 58 -32Q-1 -48 -56 -31Z", gold, 3);
      path("M-66 -30Q-12 -57 56 -33Q75 -20 56 -21Q5 -30 -63 -21Z", gold, 3);
      line("M-12 -65Q-23 -58 -24 -42 M16 -65Q30 -55 29 -41");
    }
  });
  path("M56 133Q92 132 120 148Q143 133 183 131L179 177L121 191L62 181Z", white, 2.8);
  path("M52 140Q90 141 120 155Q143 142 188 138L180 183L121 196L62 185Z", red, 3);
  line("M120 156L121 194 M71 152l25 5", 2, pale);
  for (const x of [59, 181]) {
    oval(x, 168, 12, 14, peach, 2.8);
    line("M" + (x - 5) + " 166l9 1", 1.7);
  }
}
function books(t) {
  ground(101);
  for (let i = 0; i < 3; i++)
    group(113 - i * 3, 160 - i * 39, 1, [0.05, -0.055, 0.015][i], () => {
      path("M-75 -18H87Q78 0 87 18H-75Q-102 0 -75 -18", white, 3.2);
      path("M-75 -18H0Q-16 0 0 18H-75Q-102 1 -75 -18Z", [red, teal, gold][i], 2.7);
      line("M-65 -17q-13 18 0 34M-59 -17q-13 18 0 34M-22 -17q-13 18 0 34", 2, pale);
      line("M6 -9l55 1 M34 1l48 -2 M3 9h43", 1.4, ochre);
      if (i === 1) path("M46 -2L45 31L55 22L66 32L67 -3Z", red, 2.5);
    });
  group(122, 46 + 3 * Math.sin(t * 4), 1, -0.12, () => {
    path("M-89 -6L64 -7L93 1L64 9L-89 8Q-94 1 -89 -6", gold, 2.8);
    path("M-70 -6V8H-89Q-95 0 -89 -6Z", red, 2);
    path("M64 -7L93 1L64 9L60 5L65 0L61 -3Z", peach, 1.8);
    line("M-62 -5V7 M-56 2H58 M82 1H91", 2);
  });
}
function bell(t) {
  ground(76);
  group(119, 103, 1, 0.2 * Math.sin(10 * t), () => {
    oval(0, -65, 13, 16, gold, 3.4);
    path("M-77 42C-34 7 -70 -56 0 -58C68 -59 38 7 77 42Z", gold, 4);
    dots("M7 -54Q40 -31 31 44H70Q43 10 45 -15Q41 -47 7 -54", ochre, 3, 1);
    line("M-31 -7Q-29 -31 -15 -36 M-33 2l-1 5", 5, white);
    oval(0, 44, 80, 16, gold, 3.5);
    oval(0, 46, 67, 9, ochre, 2.5);
    oval(-9 * Math.sin(10 * t), 51, 15, 14, red, 3);
  });
  rays(181, 59);
  group(59, 64, 1, -1.7, () => rays(0, 0));
}
function art(w, x, y, s, r, t, a = 1) {
  group(
    x,
    y,
    s,
    r,
    () => {
      c.translate(-120, -105);
      switch (w) {
        case "包子":
          bun(t);
          break;
        case "面包":
          bread(t);
          break;
        case "书包":
          bag(t);
          break;
        case "学生":
          student(t, 1);
          break;
        case "学习":
          books(t);
          break;
        case "开学":
          bell(t);
          break;
        case "同学":
          art("小学生", 74, 94, 0.66, -0.13, t);
          art("中学生", 169, 122, 0.66, 0.08, t + 0.4);
          break;
        case "上学":
          art("学校", 159, 74, 0.68, 0, t);
          art("书包", 62, 137 + 5 * Math.sin(7 * t), 0.78, -0.13, t);
          break;
        default: {
          const level = { 小: 0, 中: 1, 大: 2 }[w[0]] ?? 1;
          if (w.endsWith("生")) student(t, level);
          else school(t, level);
        }
      }
    },
    a,
  );
}
