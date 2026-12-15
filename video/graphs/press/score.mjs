// A small acoustic-style score synthesized from scratch. One bar per word.
// Run with node score.mjs <包|学> <output.wav>.
import { writeFileSync } from "node:fs";
const short = process.argv[2] === "包",
  bar = short ? 2 : 1.5,
  end = short ? 9.5 : 21.5;
const rate = 48000,
  frames = Math.ceil((end + (short ? 3 : 4.5)) * rate);
const L = new Float32Array(frames),
  R = new Float32Array(frames);
let seed = 17;
const rand = () => (2 * (seed = (seed * 16807) % 2147483647)) / 2147483647 - 1;
function play(at, len, vol, pan, sample) {
  const pos = Math.round(at * rate);
  for (let i = 0; i < len * rate && pos + i < frames; i++) {
    const v = vol * sample(i / rate) * Math.min(1, (len - i / rate) * 50);
    L[pos + i] += v * (1 - pan);
    R[pos + i] += v * (1 + pan);
  }
}
const tau = 2 * Math.PI;
function key(at, n, vol = 0.16, pan = 0, decay = 4) {
  const f = 440 * 2 ** ((n - 69) / 12) * tau;
  play(at, 2.1, vol, pan, (t) => {
    const ph = f * t + 0.16 * Math.sin(f * 2 * t) * Math.exp(-t * 14);
    return (
      (1 - Math.exp(-440 * t)) *
      Math.exp(-t * decay) *
      (Math.sin(ph) +
        0.25 * Math.sin(ph * 2.002) * Math.exp(-t * 5) +
        0.22 * Math.sin(ph * 4.02) * Math.exp(-t * 18) +
        0.05 * rand() * Math.exp(-t * 80))
    );
  });
}
function bass(at, n) {
  const f = 440 * 2 ** ((n - 69) / 12) * tau;
  play(
    at,
    0.93,
    0.21,
    0,
    (t) =>
      (1 - Math.exp(-240 * t)) *
      Math.exp(-t * 4.8) *
      (Math.sin(f * t) + 0.47 * Math.sin(2 * f * t) + 0.19 * Math.sin(3 * f * t) * Math.exp(-t * 8)),
  );
  play(at, 0.25, 0.19, 0, (t) => Math.sin(tau * (52 * t + 1.6 * (1 - Math.exp(-40 * t)))) * Math.exp(-21 * t));
}
function brush(at, len, v, pan) {
  let low = 0;
  play(at, len, v, pan, (t) => {
    const n = rand();
    low += 0.21 * (n - low);
    return (n - low) * Math.sin((Math.PI * t) / len) * Math.exp((-t * 2) / len);
  });
}
function tap(at) {
  brush(at, 0.065, 0.09, -0.23);
  play(at, 0.1, 0.09, 0.16, (t) => Math.exp(-55 * t) * (Math.sin(1220 * tau * t) + 0.67 * Math.sin(815 * tau * t)));
}
function chord(at, notes, v) {
  notes.forEach((n, j) => key(at + 0.014 * j, n, v, j * 0.14 - 0.21, 5.8));
}
const changes = [
  [38, 54, 57, 61, 64],
  [43, 54, 57, 59, 62],
  [40, 55, 59, 62, 66],
  [45, 55, 59, 61, 64],
  [42, 57, 61, 64, 69],
  [35, 54, 57, 62, 66],
  [40, 55, 59, 62, 66],
  [45, 55, 59, 62, 64],
];
const tune = short
  ? [
      [74, 78, 81],
      [83, 81, 76],
      [78, 76, 73],
    ]
  : [
      [74, 78],
      [81, 83],
      [71, 74],
      [76, 73],
      [78, 81],
      [83, 78],
      [76, 71],
      [73, 76],
      [74, 69],
      [71, 74],
      [76, 78],
      [81, 73],
    ];
// Three pickup notes and a dry brush as the character is written.
chord(0.01, [50, 57, 61, 66], 0.095);
[74, 78, 81].forEach((n, i) => key(0.08 + i * 0.18, n, 0.17, (i - 1) * 0.25));
key(1, 83, 0.14, 0.12);
key(1.27, 81, 0.11, -0.12);
brush(1.57, 0.42, 0.055, 0.16);
bass(2, 43);
chord(2, [54, 59, 62, 69], 0.094);
for (let i = 0; i < 5; i++) brush(1.8 + i * 0.205, 0.15, 0.025, (i - 2) * 0.1);
key(2.5, 78, 0.115);
key(3, 76, 0.1);
brush(3.12, 0.39, 0.07, -0.2);
tune.forEach(([a, b, d], i) => {
  const t = 3.5 + i * bar,
    [root, ...notes] = changes[short ? [0, 2, 3][i] : i % 8];
  bass(t, root);
  chord(t + 0.012, notes, 0.067);
  key(t, a, 0.165, -0.08);
  key(t + (i % 2 ? 0.78 : 0.53), b, 0.108, 0.17);
  if (d) key(t + 1.31, d, 0.093, -0.12);
  for (let q = 0; q < bar * 2; q++) {
    if (q === 1 || q === 3) tap(t + q * 0.5 + 0.009);
    brush(t + 0.28 + 0.5 * q, 0.098, q % 2 ? 0.043 : 0.064, 0.25);
  }
  if (i % 2) chord(t + 1, notes.slice(1), 0.049);
  else key(t + 1, root + 12, 0.108, 0.07);
});
bass(end, 38);
chord(end, [54, 57, 61, 64], 0.097);
[74, 78, 81, 86].forEach((n, i) => key(end + 0.133 * i, n, 0.14, i * 0.14 - 0.25, 2.3));
if (!short) {
  key(end + 1.5, 81, 0.092);
  key(end + 2, 78, 0.087);
  key(end + 2.25, 74, 0.089);
}
// Short cross-channel reflections, then soft saturation.
const pcm = Buffer.alloc(frames * 4 + 44);
pcm.write("RIFF");
pcm.writeUInt32LE(pcm.length - 8, 4);
pcm.write("WAVEfmt ", 8);
[16, 65536 * 2 + 1, rate, rate * 4, 65536 * 16 + 4].forEach((v, i) => pcm.writeUInt32LE(v, 16 + 4 * i));
pcm.write("data", 36);
pcm.writeUInt32LE(frames * 4, 40);
for (let i = 0; i < frames; i++) {
  if (i > 4400) {
    L[i] += 0.15 * R[i - 4109] + 0.13 * L[i - 2093];
    R[i] += 0.17 * L[i - 4339] + 0.12 * R[i - 2521];
  }
  pcm.writeInt16LE(32000 * Math.tanh(1.88 * L[i]), 44 + 4 * i);
  pcm.writeInt16LE(32000 * Math.tanh(1.88 * R[i]), 46 + 4 * i);
}
writeFileSync(process.argv[3], pcm);
