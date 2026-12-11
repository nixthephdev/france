// Turns the film clip into the homepage's scroll-scrubbed frames (src/components/home/farm-film.tsx) with
// headless Chrome, no ffmpeg: Chrome decodes the clip, seeks frame by frame and posts each canvas back here.
//   node scripts/extract-film-frames.mjs <clip.mp4>
// Writes public/film/desktop/NNN.webp (1280×720), public/film/phone/NNN.webp (405×720, a centred crop: phones
// only ever show the middle of a 16:9 frame) and public/film/still.jpg (the last frame, for reduced motion).
// Sizes match a 720p clip, so no frame is upscaled; a 1080p clip is simply scaled down to them.
import { spawn } from "node:child_process";
import { createReadStream, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const FRAMES = 90; // keep in step with FRAMES in farm-film.tsx
const SETS = { desktop: [1280, 720], phone: [405, 720] };
const QUALITY = 0.72;
const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = fileURLToPath(new URL("../public/film", import.meta.url));

const clip = process.argv[2];
if (!clip) throw new Error("Usage: node scripts/extract-film-frames.mjs <clip.mp4>");
statSync(clip);

// Runs in Chrome. Each frame is a cover crop at the target's aspect ratio (the whole frame for 16:9).
const page = `<!doctype html><script type="module">
const post = (path, body) => fetch(path, { method: "POST", body });
try {
  const video = document.createElement("video");
  video.muted = true;
  video.preload = "auto";
  video.src = URL.createObjectURL(await (await fetch("/clip")).blob());
  await new Promise((resolve, reject) => { video.onloadeddata = resolve; video.onerror = () => reject(new Error("Chrome cannot decode this clip")); });
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const save = (path, type, quality) => new Promise((resolve) => canvas.toBlob((blob) => post(path, blob).then(resolve), type, quality));
  const { videoWidth: vw, videoHeight: vh } = video;
  for (let i = 0; i < ${FRAMES}; i++) {
    await new Promise((resolve) => { video.onseeked = resolve; video.currentTime = (i / ${FRAMES}) * video.duration + 0.001; });
    for (const [name, [width, height]] of Object.entries(${JSON.stringify(SETS)})) {
      const scale = Math.max(width / vw, height / vh);
      canvas.width = width;
      canvas.height = height;
      context.drawImage(video, (vw - width / scale) / 2, (vh - height / scale) / 2, width / scale, height / scale, 0, 0, width, height);
      await save("/" + name + "/" + String(i).padStart(3, "0") + ".webp", "image/webp", ${QUALITY});
    }
  }
  canvas.width = vw;
  canvas.height = vh;
  context.drawImage(video, 0, 0);
  await save("/still.jpg", "image/jpeg", 0.9);
  await post("/done");
} catch (error) {
  await post("/fail", String(error));
}
</script>`;

rmSync(OUT, { recursive: true, force: true });
for (const name of Object.keys(SETS)) mkdirSync(join(OUT, name), { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "film-chrome-"));
let chrome;
const timer = setTimeout(() => finish("Timed out after 3 minutes"), 180_000);

const server = createServer((request, response) => {
  if (request.method === "GET") {
    if (request.url === "/clip") return createReadStream(clip).pipe(response);
    response.setHeader("content-type", "text/html");
    return response.end(page);
  }
  const chunks = [];
  request.on("data", (chunk) => chunks.push(chunk));
  request.on("end", () => {
    response.end();
    const body = Buffer.concat(chunks);
    if (request.url === "/done" || request.url === "/fail") return finish(request.url === "/fail" ? body.toString() : "");
    // Only the paths the page writes, so nothing lands outside public/film.
    if (/^\/((desktop|phone)\/\d{3}\.webp|still\.jpg)$/.test(request.url)) writeFileSync(join(OUT, request.url), body);
  });
});

server.listen(0, "127.0.0.1", () => {
  chrome = spawn(CHROME, ["--headless=new", "--user-data-dir=" + profile, `http://127.0.0.1:${server.address().port}/`]);
});

function finish(error) {
  clearTimeout(timer);
  chrome?.kill();
  server.close();
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 10 });
  } catch {} // Chrome can still hold its profile for a moment on Windows; it's only a temp folder.
  if (error) {
    console.error(error);
    process.exitCode = 1;
    return;
  }
  for (const name of Object.keys(SETS)) {
    const files = readdirSync(join(OUT, name));
    const bytes = files.reduce((sum, file) => sum + statSync(join(OUT, name, file)).size, 0);
    console.log(`${name}: ${files.length} frames, ${(bytes / 1024 / 1024).toFixed(2)} MB`);
  }
  console.log(`still: ${(statSync(join(OUT, "still.jpg")).size / 1024).toFixed(0)} KB`);
}
