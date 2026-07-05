import misriPortrait from "@/assets/misri_portrait.asset.json";
import misriMall from "@/assets/misri_mall.asset.json";
import misriChild from "@/assets/misri_child.asset.json";
import misriPpt1 from "@/assets/misri_ppt1.jpeg.asset.json";
import misriPpt2 from "@/assets/misri_ppt2.jpeg.asset.json";
import misriDeloitteLaugh from "@/assets/misri_deloitte_laugh.jpeg.asset.json";
import meMisri from "@/assets/me_misri.jpeg.asset.json";
import misriChicken from "@/assets/misri_chicken.jpeg.asset.json";
import misriChanviSelfie from "@/assets/misri_chanvi_selfie.jpeg.asset.json";
import misriBabyLove from "@/assets/misri_baby_love.jpeg.asset.json";
import misriDeloitteDay1 from "@/assets/misri_deloitte_day1.jpeg.asset.json";
import misriDscHostel from "@/assets/misri_dsc_hostel.jpeg.asset.json";
import misriFestival from "@/assets/misri_festival.jpeg.asset.json";
import misriSchoolChild from "@/assets/misri_school_child.png.asset.json";
import abhishekamNew1 from "@/assets/abhishekam_new_1.mp4.asset.json";
import abhishekamNew2 from "@/assets/abhishekam_new_2.mp4.asset.json";
import abhishekamNew3 from "@/assets/abhishekam_new_3.mp4.asset.json";
import abhishekamNew4 from "@/assets/abhishekam_new_4.mp4.asset.json";
import abhishekamNew5 from "@/assets/abhishekam_new_5.mp4.asset.json";
import abhishekamNew6 from "@/assets/abhishekam_new_6.mp4.asset.json";
import abhishekamNew7 from "@/assets/abhishekam_new_7.mp4.asset.json";
import newPhotoChicken from "@/assets/new_photo_1_chicken.jpg.asset.json";
import newPhotoChanviReel from "@/assets/new_photo_2_chanvi_reel.mov.asset.json";
import newPhotoClassroom from "@/assets/new_photo_3_classroom.mov.asset.json";
import newPhotoChanviMisritha from "@/assets/new_photo_4_chanvi_misritha.mov.asset.json";
import newPhotoDeloitte from "@/assets/new_photo_5_deloitte.jpg.asset.json";
import newPhotoDiet from "@/assets/new_photo_6_diet.jpg.asset.json";
import newPhotoNewYear from "@/assets/new_photo_7_newyear.mp4.asset.json";
import { sendSiteResponseEmail } from "@/lib/email.functions";

const REDDY_EMAIL = "devivaraprasadreddyk@gmail.com";

// The 7 latest uploads, in the order Misri shared them.
// Photo slots (chicken eat, Deloitte office, DIET Rajahmundry) render as images.
// Reel slots (Chanvi reel, classroom video, Chanvi loves Misritha, New Year reel)
// render as videos in the Special Moments gallery and the teaser/trailer reel.
export const NEW_PHOTOS = [
  { asset: newPhotoChicken, label: "1 · Chicken eat day 🍗" },
  { asset: newPhotoDeloitte, label: "5 · Deloitte office 💼" },
  { asset: newPhotoDiet, label: "6 · DIET, Rajahmundry 🎓" },
].map(({ asset, label }) => ({ src: asset.url, label }));

export const NEW_REELS = [
  { asset: newPhotoChanviReel, label: "2 · Reel with Chanvi 🎬" },
  { asset: newPhotoClassroom, label: "3 · Classroom video 🏫" },
  { asset: newPhotoChanviMisritha, label: "4 · Chanvi loves Misritha 💞" },
  { asset: newPhotoNewYear, label: "7 · New Year reel 🎆" },
].map(({ asset, label }) => ({ src: asset.url, label }));

export const FRAME_PHOTOS = [
  ...NEW_PHOTOS,
  ...[
    { asset: misriPortrait, label: "Misri portrait" },
    { asset: meMisri, label: "Me and Misri" },
    { asset: misriMall, label: "Mall memory" },
    { asset: misriChild, label: "Childhood memory" },
    { asset: misriPpt1, label: "PPT memory 1" },
    { asset: misriPpt2, label: "PPT memory 2" },
    { asset: misriDeloitteLaugh, label: "Deloitte laugh" },
    { asset: misriChicken, label: "Funny food memory" },
    { asset: misriChanviSelfie, label: "Chanvi selfie" },
    { asset: misriBabyLove, label: "Baby love memory" },
    { asset: misriDeloitteDay1, label: "Deloitte day one" },
    { asset: misriDscHostel, label: "DSC hostel memory" },
    { asset: misriFestival, label: "Festival memory" },
    { asset: misriSchoolChild, label: "School childhood memory" },
  ].map(({ asset, label }) => ({ src: asset.url, label })),
];


type MediaEntry = { src: string; label: string };

const newReelEntries: MediaEntry[] = NEW_REELS;

export const TEASER_VIDEOS: MediaEntry[] = [
  ...newReelEntries,
];

export const TRAILER_VIDEOS: MediaEntry[] = [
  ...newReelEntries,
];




export const ABHISHEKAM_VIDEOS = [
  abhishekamNew1,
  abhishekamNew2,
  abhishekamNew3,
  abhishekamNew4,
  abhishekamNew5,
  abhishekamNew6,
  abhishekamNew7,
].map((asset, index) => ({ src: asset.url, label: `Abhishekam clip ${index + 1}` }));


function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function coverImage(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const scale = Math.max(w / img.width, h / img.height);
  const sw = w / scale;
  const sh = h / scale;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}

function drawFallback(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, label: string) {
  const grd = ctx.createLinearGradient(x, y, x + w, y + h);
  grd.addColorStop(0, "#7c2d12");
  grd.addColorStop(1, "#be185d");
  ctx.fillStyle = grd;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(255,255,255,.86)";
  ctx.font = "700 34px Georgia";
  ctx.textAlign = "center";
  ctx.fillText("Misri", x + w / 2, y + h / 2 - 8);
  ctx.font = "18px Georgia";
  ctx.fillText(label, x + w / 2, y + h / 2 + 26);
}

export async function downloadFriendshipFrame() {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 2000;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const images = await Promise.all(FRAME_PHOTOS.map((p) => loadImage(p.src)));

  const bg = ctx.createLinearGradient(0, 0, 1600, 2000);
  bg.addColorStop(0, "#120917");
  bg.addColorStop(0.45, "#341428");
  bg.addColorStop(1, "#07030a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1600, 2000);

  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = i % 3 === 0 ? "#facc15" : i % 3 === 1 ? "#fb7185" : "#ffffff";
    ctx.globalAlpha = 0.35 + (i % 5) * 0.12;
    ctx.beginPath();
    ctx.arc((i * 97) % 1600, (i * 151) % 2000, 2 + (i % 4), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.translate(800, 945);
  ctx.rotate(-0.02);
  ctx.shadowColor = "rgba(250,204,21,.7)";
  ctx.shadowBlur = 50;
  ctx.fillStyle = "rgba(255,255,255,.06)";
  ctx.roundRect(-620, -560, 1240, 1180, 56);
  ctx.fill();
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 20;
  ctx.roundRect(-620, -560, 1240, 1180, 56);
  ctx.stroke();
  ctx.restore();

  const slots = [
    [240, 430, 360, 470], [640, 380, 420, 560], [1100, 430, 300, 430],
    [200, 950, 300, 390], [540, 980, 300, 390], [880, 980, 300, 390], [1220, 950, 210, 390],
    [270, 1390, 280, 300], [590, 1410, 420, 300], [1050, 1390, 280, 300],
  ];
  slots.forEach(([x, y, w, h], i) => {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(((i % 5) - 2) * 0.025);
    ctx.shadowColor = "rgba(0,0,0,.45)";
    ctx.shadowBlur = 25;
    ctx.fillStyle = "#fff7ed";
    ctx.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20);
    const img = images[i % images.length];
    if (img) coverImage(ctx, img, -w / 2, -h / 2, w, h);
    else drawFallback(ctx, -w / 2, -h / 2, w, h, FRAME_PHOTOS[i % FRAME_PHOTOS.length].label);
    ctx.restore();
  });

  ctx.fillStyle = "#fef3c7";
  ctx.textAlign = "center";
  ctx.font = "700 86px Georgia";
  ctx.fillText("Cinematic Memory Frame", 800, 190);
  ctx.font = "52px Georgia";
  ctx.fillText("Misri × Reddy", 800, 275);
  ctx.font = "italic 42px Georgia";
  ctx.fillText("Some bonds are not photos — they are scenes saved forever.", 800, 1815);
  ctx.font = "34px Georgia";
  ctx.fillText("Chamkis, memories, care, fights, calls, and one unforgettable girl ✨", 800, 1885);

  canvas.toBlob((blob) => blob && downloadBlob("misri-20-months-friendship-frame.png", blob), "image/png");
}

// Web3Forms free access key — no email activation needed.
// Get your own key in 30 sec at https://web3forms.com (paste your Gmail,
// they instantly email you an access_key). Then either replace the string
// below or set VITE_WEB3FORMS_KEY in .env / Vercel env vars.
const WEB3FORMS_ACCESS_KEY =
  (typeof import.meta !== "undefined" &&
    ((import.meta as any).env?.VITE_WEB3FORMS_KEY ||
      (import.meta as any).env?.VITE_WEB3FORMS_ACCESS_KEY)) ||
  "";

export async function sendResponseEmail(subject: string, response: Record<string, unknown>) {
  try {
    const serverResult = await sendSiteResponseEmail({ data: { subject, response } });
    if (serverResult.ok) return;
    console.warn(`[email] backend send skipped/failed: ${serverResult.reason}`);
  } catch (e) {
    console.warn("[email] backend delivery failed, trying browser fallback:", e);
  }

  if (!WEB3FORMS_ACCESS_KEY) {
    console.warn("[email] WEB3FORMS_KEY / VITE_WEB3FORMS_KEY not set — skipping email, Cloud DB still saved.");
    return;
  }
  try {
    const message = Object.entries(response)
      .map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v, null, 2) : v}`)
      .join("\n\n");
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject,
        from_name: "Misri Birthday Site",
        email: REDDY_EMAIL,
        to: REDDY_EMAIL,
        message,
      }),
    });
    const result = await res.json().catch(() => null);
    if (!res.ok || result?.success === false) {
      console.warn("[email] Web3Forms browser fallback failed:", result ?? res.statusText);
    }
  } catch (e) {
    console.warn("[email] delivery failed, Cloud DB still saved:", e);
  }
}

function startSoftMusic(stream: MediaStream, duration: number) {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  const ctx = new AudioCtx();
  const dest = ctx.createMediaStreamDestination();
  stream.addTrack(dest.stream.getAudioTracks()[0]);
  const notes = [261.63, 329.63, 392, 493.88, 440, 392, 329.63, 293.66];
  for (let t = 0; t < duration; t += 0.55) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = notes[Math.floor(t / 0.55) % notes.length];
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + t);
    gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.48);
    osc.connect(gain).connect(dest);
    osc.start(ctx.currentTime + t);
    osc.stop(ctx.currentTime + t + 0.5);
  }
  return ctx;
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 32, size / 32);
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-18, -8, -32, 10, 0, 30);
  ctx.bezierCurveTo(32, 10, 18, -8, 0, 8);
  ctx.fill();
  ctx.restore();
}

export async function downloadMemoryVideo(kind: "teaser" | "trailer") {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const images = await Promise.all(FRAME_PHOTOS.map((p) => loadImage(p.src)));
  const duration = kind === "teaser" ? 8 : 14;
  const stream = canvas.captureStream(24);
  const audio = startSoftMusic(stream, duration);
  const chunks: Blob[] = [];
  const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
  recorder.ondataavailable = (event) => event.data.size && chunks.push(event.data);
  recorder.onstop = () => {
    audio?.close().catch(() => undefined);
    downloadBlob(`misri-${kind}.webm`, new Blob(chunks, { type: "video/webm" }));
  };

  const start = performance.now();
  recorder.start();
  const draw = () => {
    const t = Math.min((performance.now() - start) / 1000, duration);
    const bg = ctx.createLinearGradient(0, 0, 1280, 720);
    bg.addColorStop(0, "#1f1024");
    bg.addColorStop(1, "#5c1f3a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1280, 720);
    for (let i = 0; i < 80; i++) {
      ctx.globalAlpha = 0.25 + (i % 4) * 0.14;
      ctx.fillStyle = i % 2 ? "#fda4af" : "#fde68a";
      ctx.beginPath();
      ctx.arc((i * 79 + t * 45) % 1280, (i * 43 + Math.sin(t + i) * 18) % 720, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const active = Math.floor((t / duration) * images.length) % images.length;
    [-1, 0, 1].forEach((offset, j) => {
      const img = images[(active + offset + images.length) % images.length];
      const w = j === 1 ? 430 : 300;
      const h = j === 1 ? 520 : 380;
      const x = 640 + offset * 350 - w / 2 + Math.sin(t * 0.9 + j) * 18;
      const y = 130 + (j === 1 ? 0 : 70);
      ctx.save();
      ctx.translate(x + w / 2, y + h / 2);
      ctx.rotate(offset * 0.07 + Math.sin(t + j) * 0.015);
      ctx.shadowColor = "rgba(250,204,21,.55)";
      ctx.shadowBlur = j === 1 ? 40 : 18;
      ctx.fillStyle = "#fff7ed";
      ctx.fillRect(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16);
      if (img) coverImage(ctx, img, -w / 2, -h / 2, w, h);
      else drawFallback(ctx, -w / 2, -h / 2, w, h, "Misri memory");
      ctx.restore();
    });
    ctx.fillStyle = "#fef3c7";
    ctx.textAlign = "center";
    ctx.font = "700 58px Georgia";
    ctx.fillText(kind === "teaser" ? "Misri, the surprise starts now…" : "The real trailer of 20 months", 640, 86);
    ctx.font = "italic 28px Georgia";
    ctx.fillText(kind === "teaser" ? "A story made of care, prayers and little fights ✨" : "Every page inside this website is about you 🤍", 640, 665);
    ctx.globalAlpha = 0.55 + Math.sin(t * 4) * 0.2;
    ctx.fillStyle = "#fb7185";
    for (let i = 0; i < 9; i++) drawHeart(ctx, 130 + i * 128, 600 + Math.sin(t * 2 + i) * 18, 18 + (i % 3) * 5);
    ctx.globalAlpha = 1;
    if (t < duration) requestAnimationFrame(draw);
    else recorder.stop();
  };
  draw();
}