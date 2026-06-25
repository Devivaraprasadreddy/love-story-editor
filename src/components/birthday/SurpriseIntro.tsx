import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Heart, Play, Sparkles, Volume2, VolumeX } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { FloatingHearts, GlowOrbs, Stars } from "./Particles";
import { FRAME_PHOTOS, TEASER_VIDEOS, TRAILER_VIDEOS, downloadMemoryVideo, sendResponseEmail } from "./downloadMedia";

type Step = "ready" | "story" | "teaser" | "trailerChat" | "trailer" | "final";

// Heartfelt Telugu-feel melodic loop (raga-inspired, A-minor pentatonic) played live
// via Web Audio. Self-contained so teaser & trailer always have background music.
const MELODY_NOTES = [
  // freq (Hz), beat duration
  [440.0, 0.55], [523.25, 0.55], [659.25, 0.55], [587.33, 1.1],
  [523.25, 0.55], [440.0, 0.55], [392.0, 1.1],
  [349.23, 0.55], [440.0, 0.55], [523.25, 0.55], [659.25, 1.1],
  [587.33, 0.55], [523.25, 0.55], [440.0, 1.65],
] as const;

const SURPRISE_LOVE_SCORE_MP3 = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3";

function useBackgroundMusic(active: boolean, muted: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!active) {
      stopRef.current?.();
      stopRef.current = null;
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    masterRef.current = master;
    master.gain.value = muted ? 0 : 0.45;
    master.connect(ctx.destination);

    // soft pad drone (A2 + E3) for emotional bed
    const pad = ctx.createGain();
    pad.gain.value = 0.12;
    pad.connect(master);
    [110, 164.81].forEach((f) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      o.connect(pad);
      o.start();
      // store stop ref later via closure
      (pad as unknown as { _oscs?: OscillatorNode[] })._oscs ??= [];
      (pad as unknown as { _oscs?: OscillatorNode[] })._oscs!.push(o);
    });

    let cancelled = false;
    const playLoop = async () => {
      let t = ctx.currentTime + 0.1;
      while (!cancelled) {
        for (const [freq, dur] of MELODY_NOTES) {
          if (cancelled) break;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.value = freq;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.65, t + 0.05);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.95);
          osc.connect(g).connect(master);
          osc.start(t);
          osc.stop(t + dur);
          t += dur;
        }
        // wait until current loop is mostly done
        const wait = (t - ctx.currentTime) * 1000 - 200;
        await new Promise((r) => setTimeout(r, Math.max(200, wait)));
      }
    };
    playLoop();

    stopRef.current = () => {
      cancelled = true;
      try {
        (pad as unknown as { _oscs?: OscillatorNode[] })._oscs?.forEach((o) => o.stop());
      } catch { /* noop */ }
      ctx.close().catch(() => undefined);
      masterRef.current = null;
    };
    return () => stopRef.current?.();
  }, [active]);

  useEffect(() => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    master.gain.setTargetAtTime(muted ? 0 : 0.45, ctx.currentTime, 0.05);
  }, [muted]);
}

const ENDING_QUOTES = [
  "Some friendships are not found — they are prayed for. You are mine, Misri. 🤍",
  "Nuvvu naa life lo oka chapter kaadu — nuvvu naa whole story. 📖❤",
  "Distance ainaa, silence ainaa, naa care nee meeda eppudu same Misri.",
  "If God ever asks me what's the best thing He gave me — naa answer 'Misri' antaa. 🙏",
  "Twenty months. Thousand calls. One unforgettable girl. Always you. ✨",
];

const saveReaction = async (response_type: "teaser" | "trailer" | "final_surprise", response: Record<string, unknown>, percentage?: number) => {
  const payload = {
    response_type,
    response,
    percentage,
    submitted_at: new Date().toISOString(),
    user_agent: navigator.userAgent,
  };
  try {
    await supabase.from("surprise_responses" as never).insert(payload as never);
  } catch {
    // Local copy below still protects the answer if network is unavailable.
  }
  try {
    localStorage.setItem(`misri_${response_type}_response`, JSON.stringify(payload));
  } catch {
    // Ignore storage limits.
  }
  sendResponseEmail(`Misri ${response_type.replace("_", " ")} response 💌`, payload);
};

function MiniCinema({ title, subtitle, mode }: { title: string; subtitle: string; mode: "teaser" | "trailer" }) {
  const photos = mode === "teaser" ? FRAME_PHOTOS.slice(0, 6) : FRAME_PHOTOS.slice(4, 14);
  const videos = mode === "teaser" ? TEASER_VIDEOS : TRAILER_VIDEOS;
  return (
    <div className="glass relative mx-auto mt-6 aspect-video w-full max-w-4xl overflow-hidden rounded-3xl shadow-glow">
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      {videos[0] && (
        <video
          key={`${mode}-hero-video`}
          src={videos[0].src}
          autoPlay
          muted
          loop
          playsInline
          controls
          className="absolute inset-0 h-full w-full object-cover opacity-65"
        />
      )}
      <div className="absolute inset-0 bg-background/35" />
      {photos.map((photo, i) => (
        <motion.img
          key={`${mode}-${photo.src}-${i}`}
          src={photo.src}
          alt={photo.label}
          initial={{ opacity: 0, scale: 0.8, rotate: i % 2 ? 8 : -8 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.82, 1.02, 1.06], x: [0, i % 2 ? 28 : -28], rotate: i % 2 ? [8, -3] : [-8, 3] }}
          transition={{ duration: mode === "teaser" ? 5 : 7, delay: i * 0.75, repeat: Infinity, repeatDelay: photos.length * 0.55 }}
          className="absolute h-[62%] w-[28%] rounded-2xl object-cover shadow-glow"
          style={{ left: `${9 + (i % 4) * 22}%`, top: `${18 + (i % 3) * 6}%` }}
        />
      ))}
      {videos.slice(1, 3).map((video, i) => (
        <motion.video
          key={`${mode}-${video.src}`}
          src={video.src}
          autoPlay
          muted
          loop
          playsInline
          controls
          initial={{ opacity: 0, y: 24, rotate: i ? 4 : -4 }}
          animate={{ opacity: 1, y: 0, rotate: i ? 4 : -4 }}
          transition={{ delay: 1 + i * 0.4, duration: 0.8 }}
          className="absolute bottom-[22%] h-[34%] w-[18%] rounded-2xl border border-amber-200/40 object-cover shadow-glow"
          style={{ right: `${8 + i * 20}%` }}
        />
      ))}
      {Array.from({ length: 34 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            background: "var(--gradient-gold)",
            boxShadow: "0 0 14px oklch(0.85 0.16 80)",
            animation: `sparkle ${1.1 + (i % 4) * 0.25}s ease-in-out ${i * 0.05}s infinite`,
          }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 bg-background/70 p-6 text-center backdrop-blur-sm">
        <h2 className="font-serif text-3xl font-semibold text-gradient-gold md:text-5xl">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">{subtitle}</p>
      </div>
    </div>
  );
}

export function SurpriseIntro({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState<Step>("ready");
  const [teaserPercent, setTeaserPercent] = useState(90);
  const [trailerPercent, setTrailerPercent] = useState(100);
  const [noCount, setNoCount] = useState(0);
  const [muted, setMuted] = useState(false);
  const [mp3Playing, setMp3Playing] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const boostedAudioRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);

  const musicActive = step === "teaser" || step === "trailer" || step === "final";
  useBackgroundMusic(musicActive, muted);

  const setupAudioBoost = (audio: HTMLAudioElement) => {
    if (boostedAudioRef.current) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(audio);
      const gain = ctx.createGain();
      gain.gain.value = 2.35;
      source.connect(gain).connect(ctx.destination);
      boostedAudioRef.current = { ctx, gain };
    } catch {
      // If the browser blocks Web Audio routing, normal <audio> still works.
    }
  };

  const playLoveScore = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setupAudioBoost(audio);
    boostedAudioRef.current?.ctx.resume().catch(() => undefined);
    if (boostedAudioRef.current) boostedAudioRef.current.gain.gain.value = 2.35;
    audio.muted = false;
    audio.volume = 1;
    setMuted(false);
    audio.play().then(() => setMp3Playing(true)).catch(() => setMp3Playing(false));
  };

  const pauseLoveScore = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    if (boostedAudioRef.current) boostedAudioRef.current.gain.gain.value = 0;
    setMp3Playing(false);
    setMuted(true);
  };

  const openStepWithMusic = (nextStep: Step) => {
    setStep(nextStep);
    window.setTimeout(playLoveScore, 80);
  };

  const noLines = [
    "No no Misri 😤 your surprise is waiting like a hero entry!",
    "Ayyoo no escape madam — Reddy already locked this page 😂",
    "No cheating popup activated: click yes and behave like good girl 😌",
  ];

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-10">
      <GlowOrbs />
      <Stars count={120} />
      <FloatingHearts count={12} />
      <audio
        ref={audioRef}
        src={SURPRISE_LOVE_SCORE_MP3}
        crossOrigin="anonymous"
        loop
        preload="auto"
        onPlay={() => { setMp3Playing(true); setMuted(false); }}
        onPause={() => setMp3Playing(false)}
      />
      {musicActive && (
        <div className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-3xl border border-amber-200/40 bg-black/80 p-3 shadow-[0_20px_60px_rgba(244,114,182,0.35)] backdrop-blur md:bottom-5">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-[10px] uppercase tracking-[0.28em] text-amber-100">Love score MP3 · speaker loud</p>
            <button
              onClick={mp3Playing ? pauseLoveScore : playLoveScore}
              className="inline-flex items-center gap-2 rounded-full bg-amber-200 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black hover:bg-amber-100"
              aria-label={mp3Playing ? "Pause background music" : "Play background music"}
            >
              {mp3Playing ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              {mp3Playing ? "Playing" : "Play"}
            </button>
          </div>
          <audio
            src={SURPRISE_LOVE_SCORE_MP3}
            controls
            loop
            preload="auto"
            className="w-full"
            onPlay={playLoveScore}
            onPause={pauseLoveScore}
            style={{ filter: "invert(0.9) hue-rotate(180deg)", colorScheme: "dark" }}
          />
        </div>
      )}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          {step === "ready" && (
            <motion.div key="ready" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="glass max-w-2xl rounded-3xl p-8 shadow-glow">
              <Sparkles className="mx-auto h-12 w-12 text-primary" />
              <h1 className="mt-4 font-serif text-4xl font-bold text-gradient-gold md:text-6xl">Real surprise before login 😏</h1>
              <p className="mt-4 text-muted-foreground">Are you ready to see the real surprise, Misri?</p>
              {noCount > 0 && <p className="mt-4 rounded-2xl bg-white/10 px-4 py-3 text-sm italic text-rose-200">{noLines[(noCount - 1) % noLines.length]}</p>}
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button onClick={() => setStep("story")} className="rounded-full px-7 py-3 font-semibold text-primary-foreground shadow-glow" style={{ background: "var(--gradient-gold)" }}>Yes, show me ✨</button>
                <button onClick={() => setNoCount((v) => v + 1)} className="glass rounded-full px-7 py-3 font-semibold">No 🙈</button>
              </div>
            </motion.div>
          )}

          {step === "story" && (
            <motion.div key="story" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -20 }} className="glass max-w-2xl rounded-3xl p-8 shadow-glow">
              <Heart className="mx-auto h-12 w-12 text-rose-400" fill="currentColor" />
              <h2 className="mt-4 font-serif text-3xl text-gradient-gold">Small story first…</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">Once upon a time, one girl cared, prayed, fought, laughed, and unknowingly became the whole surprise. That girl is you. Now teaser time 🎬</p>
               <button onClick={() => openStepWithMusic("teaser")} className="mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3 font-semibold text-primary-foreground shadow-glow" style={{ background: "var(--gradient-gold)" }}><Play className="h-4 w-4" /> Play teaser</button>
            </motion.div>
          )}

          {step === "teaser" && (
            <motion.div key="teaser" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full">
              <MiniCinema mode="teaser" title="Teaser: 20 months loading…" subtitle="Heartfelt memories, chamkis, Telugu-feel music, and one hidden website inside." />
              <div className="mx-auto mt-6 max-w-2xl rounded-3xl glass p-5 shadow-glow">
                <label className="text-sm text-muted-foreground">How thrilled are you after teaser? {teaserPercent}%</label>
                <input type="range" min="0" max="100" value={teaserPercent} onChange={(e) => setTeaserPercent(Number(e.target.value))} className="mt-3 w-full accent-amber-300" />
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button onClick={() => downloadMemoryVideo("teaser")} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm hover:bg-white/20"><Download className="h-4 w-4" /> Download teaser</button>
                  <button onClick={() => { saveReaction("teaser", { message: "Watched teaser", thrilled: teaserPercent }, teaserPercent); setStep("trailerChat"); }} className="rounded-full px-6 py-2 font-semibold text-primary-foreground shadow-glow" style={{ background: "var(--gradient-gold)" }}>Save & next surprise</button>
                </div>
              </div>
            </motion.div>
          )}

          {step === "trailerChat" && (
            <motion.div key="trailerChat" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="glass max-w-2xl rounded-3xl p-8 shadow-glow">
              <h2 className="font-serif text-3xl text-gradient-gold">Trailer ki ready aa? 😌</h2>
              <p className="mt-4 text-muted-foreground">Teaser is only warning. Trailer lo actual emotion, photos, friendship, and Reddy overaction full ga untundi.</p>
               <button onClick={() => openStepWithMusic("trailer")} className="mt-7 rounded-full px-7 py-3 font-semibold text-primary-foreground shadow-glow" style={{ background: "var(--gradient-gold)" }}>Yes, play trailer 🎞️</button>
            </motion.div>
          )}

          {step === "trailer" && (
            <motion.div key="trailer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full">
              <MiniCinema mode="trailer" title="Trailer: The Journey of Misri & Reddy" subtitle="Every section inside is a page from friendship, care, pain, prayers and hope." />
              <div className="mx-auto mt-6 max-w-3xl rounded-3xl glass p-6 shadow-glow">
                <p className="text-xs uppercase tracking-[0.3em] text-primary">Ending quotes — for you, Misri 🤍</p>
                <div className="mt-4 grid gap-3 text-left">
                  {ENDING_QUOTES.map((q, i) => (
                    <motion.p
                      key={q}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.6, duration: 0.7 }}
                      className="rounded-2xl border border-primary/20 bg-white/5 px-4 py-3 font-serif text-base italic leading-relaxed text-rose-100 md:text-lg"
                    >
                      “{q}”
                    </motion.p>
                  ))}
                </div>
                <label className="mt-6 block text-sm text-muted-foreground">Trailer impact percentage? {trailerPercent}%</label>
                <input type="range" min="0" max="100" value={trailerPercent} onChange={(e) => setTrailerPercent(Number(e.target.value))} className="mt-3 w-full accent-amber-300" />
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button onClick={() => downloadMemoryVideo("trailer")} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm hover:bg-white/20"><Download className="h-4 w-4" /> Download trailer</button>
                  <button onClick={() => { saveReaction("trailer", { message: "Watched trailer", impact: trailerPercent }, trailerPercent); setStep("final"); }} className="rounded-full px-6 py-2 font-semibold text-primary-foreground shadow-glow" style={{ background: "var(--gradient-gold)" }}>Save & reveal</button>
                </div>
              </div>
            </motion.div>
          )}

          {step === "final" && (
            <motion.div key="final" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="glass max-w-2xl rounded-3xl p-8 shadow-glow">
              <Sparkles className="mx-auto h-14 w-14 text-primary" />
              <h2 className="mt-4 font-serif text-4xl text-gradient-gold">This is your real surprise…</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">But don't feel angry 😅 the surprise is on you, Misri. Every photo, every song, every quote, every answer — all made only for you.</p>
              <p className="mt-5 font-serif text-lg italic text-rose-100">“{ENDING_QUOTES[ENDING_QUOTES.length - 1]}”</p>
               <button onClick={() => { pauseLoveScore(); saveReaction("final_surprise", { message: "Going to login after final popup" }); onDone(); }} className="mt-7 rounded-full px-7 py-3 font-semibold text-primary-foreground shadow-glow" style={{ background: "var(--gradient-gold)" }}>Okay, take me to login 🔐</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}