#!/usr/bin/env node
/* ==========================================================================
   Render vocabulary graphs as 9:16 videos (Instagram Reels) + a cover image.

     node render.mjs 学 上 好            three graphs
     node render.mjs --all               every graph in the word list
     node render.mjs --list              ids, sizes and lengths, no rendering
     node render.mjs 学 --cover-only      just the thumbnail

   Options (defaults come from the preset, see PRESETS below):
     --preset hsk2       word list + labels + output folder
     --data <file>       a word list in the HSK_VOCAB shape (site/assets/js/data/vocab.js)
     --level "HSK 2"     used in the title and the "new in" tag
     --out <dir>         output folder
     --palette paper     paper or night; a list (paper,night) makes one
                         video per palette, named <pinyin>-<id>-<palette>
     --fps 30  --crf 18  --jobs 2
     --audio <file>      soundtrack (faded out at the end); silent track otherwise
     --no-audio          omit the audio stream entirely
     --progressive       illustrated maps: reveal each image and arrow with its word
     --cover-only / --video-only
     --guides            draw the Instagram safe zone (red) and the 3:4 grid crop (blue) for checking
     --stage <html>      another stage page with the same Reel.boot/setup/seek/cover API

   Needs ffmpeg on the PATH and Google Chrome (or set CHROME_PATH).
   ========================================================================== */
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");

const PRESETS = {
  hsk2: {
    data: "site/assets/js/data/vocab.js",
    level: "HSK 2",
    out: "social/graphs/hsk2",
  },
};

/* ---------------- arguments ---------------- */
function parseArgs(argv) {
  const o = { ids: [], flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) { o.ids.push(a); continue; }
    const k = a.slice(2);
    if (["all", "list", "cover-only", "video-only", "no-audio", "progressive", "guides", "help"].includes(k)) o.flags[k] = true;
    else o.flags[k] = argv[++i];
  }
  return o;
}
const args = parseArgs(process.argv.slice(2));
if (args.flags.help) {
  console.log((await import("node:fs")).readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0].split("\n").slice(2, -1).join("\n"));
  process.exit(0);
}
const preset = PRESETS[args.flags.preset || "hsk2"];
if (!preset) throw new Error(`Unknown preset "${args.flags.preset}". Known: ${Object.keys(PRESETS).join(", ")}`);
const cfg = {
  ...preset,
  ...Object.fromEntries(["data", "level", "out", "audio"].filter((k) => args.flags[k] !== undefined).map((k) => [k, args.flags[k]])),
  palettes: String(args.flags.palette || preset.palette || "paper").split(",").map((p) => p.trim()).filter(Boolean),
  fps: +(args.flags.fps || 30),
  crf: +(args.flags.crf || 18),
  jobs: Math.max(1, +(args.flags.jobs || 2)),
  scale: 2, // the stage is 540 × 960 CSS px → 1080 × 1920
};
const STAGE = args.flags.stage ? path.resolve(args.flags.stage) : path.join(HERE, "stage/reel.html");
const dataFile = path.resolve(ROOT, cfg.data);
const outDir = path.resolve(ROOT, cfg.out);
if (!existsSync(dataFile)) throw new Error(`No word list at ${dataFile}`);

/* ---------------- browser ---------------- */
function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const mac = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  return existsSync(mac) ? mac : undefined; // undefined: let Playwright find its own Chromium
}
const browser = await chromium.launch({ executablePath: chromePath(), args: ["--font-render-hinting=none", "--force-color-profile=srgb"] });

async function openStage() {
  const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: cfg.scale });
  page.on("pageerror", (e) => console.error("  page error:", e.message));
  await page.goto(pathToFileURL(STAGE).href, { waitUntil: "load" });
  const info = await page.evaluate((data) => window.Reel.boot({ data }), pathToFileURL(dataFile).href);
  return { page, info };
}

/* ---------------- output names ---------------- */
const TONED = { ā: "a", á: "a", ǎ: "a", à: "a", ē: "e", é: "e", ě: "e", è: "e", ī: "i", í: "i", ǐ: "i", ì: "i", ō: "o", ó: "o", ǒ: "o", ò: "o", ū: "u", ú: "u", ǔ: "u", ù: "u", ǖ: "v", ǘ: "v", ǚ: "v", ǜ: "v", ü: "v" };
const slug = (hub) => {
  const py = hub.py.replace(/[^\x00-\x7f]/g, (c) => TONED[c] || "").replace(/[^a-z]+/gi, "").toLowerCase() || "x";
  return `${py}-${hub.id}`.replace(/[\/\\:*?"<>|\s]+/g, "-");
};

/* ---------------- one graph ---------------- */
function ffmpeg(file, duration) {
  const a = ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(cfg.fps), "-c:v", "mjpeg", "-i", "-"];
  const mute = args.flags["no-audio"];
  if (mute) a.push("-an");
  else if (cfg.audio) a.push("-i", path.resolve(cfg.audio));
  else a.push("-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo");
  a.push(
    "-t", duration.toFixed(3),
    "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    "-c:v", "libx264", "-preset", "slow", "-crf", String(cfg.crf), "-profile:v", "high", "-r", String(cfg.fps),
    "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
    "-map", "0:v",
  );
  if (!mute) a.push("-map", "1:a", "-c:a", "aac", "-b:a", "160k");
  if (!mute && cfg.audio) a.push("-af", `apad,afade=t=out:st=${Math.max(0, duration - 1.2).toFixed(2)}:d=1.2`);
  a.push("-movflags", "+faststart", file);
  const p = spawn("ffmpeg", a, { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((ok, fail) => p.on("close", (c) => (c ? fail(new Error(`ffmpeg exited with ${c}`)) : ok())));
  return { stdin: p.stdin, done };
}
const write = (stream, buf) => new Promise((ok) => (stream.write(buf) ? ok() : stream.once("drain", ok)));

async function renderOne(page, { hub, palette }) {
  const name = slug(hub) + (args.flags.palette ? `-${palette}` : "");
  const scene = await page.evaluate(([id, o]) => window.Reel.setup(id, o), [hub.id, { level: cfg.level, palette, guides: !!args.flags.guides, progressive: !!args.flags.progressive }]);
  if (scene.tooTall) console.warn(`  ${hub.id}: ${scene.tooTall} caption(s) taller than the card's space; they reach past the safe zone`);
  const t0 = Date.now();
  if (!args.flags["cover-only"]) {
    const frames = Math.ceil(scene.duration * cfg.fps);
    const file = path.join(outDir, `${name}.mp4`);
    const ff = ffmpeg(file, frames / cfg.fps);
    for (let i = 0; i < frames; i++) {
      await page.evaluate((t) => window.Reel.seek(t), i / cfg.fps);
      await write(ff.stdin, await page.screenshot({ type: "jpeg", quality: 95 }));
    }
    ff.stdin.end();
    await ff.done;
  }
  if (!args.flags["video-only"]) {
    await page.evaluate(() => window.Reel.cover());
    await page.screenshot({ path: path.join(outDir, `${name}-cover.jpg`), type: "jpeg", quality: 95 });
  }
  console.log(`  ${hub.h.padEnd(3, "　")} ${name.padEnd(22)} ${String(scene.words).padStart(2)} words  ${scene.duration.toFixed(1)}s  ${scene.ring ? "ring" : "columns"}${scene.scale < 1 ? ` ×${scene.scale.toFixed(2)}` : ""}  (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
}

/* ---------------- main ---------------- */
try {
  const first = await openStage();
  const { hubs, count } = first.info;
  if (args.flags.list) {
    for (const h of hubs) {
      const d = await first.page.evaluate((id) => window.Reel.setup(id, {}), h.id);
      console.log(`${h.id.padEnd(8)} ${h.py.padEnd(10)} ${String(h.words).padStart(2)} words  ${d.duration.toFixed(1)}s  ${h.en}`);
    }
    console.log(`${count} graphs`);
  } else {
    const ids = args.flags.all ? hubs.map((h) => h.id) : args.ids;
    if (!ids.length) throw new Error("Name one or more graphs (e.g. 学 上 好), or pass --all. --list shows them.");
    const hubsTodo = ids.map((id) => hubs.find((h) => h.id === id) || hubs.find((h) => h.h === id) || (() => { throw new Error(`No graph "${id}" (try --list)`); })());
    const todo = hubsTodo.flatMap((hub) => cfg.palettes.map((palette) => ({ hub, palette })));
    mkdirSync(outDir, { recursive: true });
    console.log(`Rendering ${todo.length} video${todo.length > 1 ? "s" : ""} → ${path.relative(process.cwd(), outDir) || "."}`);
    const pages = [first.page];
    for (let k = 1; k < Math.min(cfg.jobs, todo.length); k++) pages.push((await openStage()).page);
    let next = 0;
    await Promise.all(pages.map(async (page) => { while (next < todo.length) await renderOne(page, todo[next++]); }));
  }
} finally {
  await browser.close();
}
