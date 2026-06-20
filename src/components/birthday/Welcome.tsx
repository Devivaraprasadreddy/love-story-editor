import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Stars, GlowOrbs, FloatingHearts } from "./Particles";

export function Welcome({ onOpen }: { onOpen: () => void }) {
  const [showPopup, setShowPopup] = useState(false);
  const [transition, setTransition] = useState(false);
  const [typed, setTyped] = useState("");
  // Friendship started Nov 2024 → counting up to her birthday (Jul 4, 2026)
  const start = new Date(2024, 10, 1);
  const target = new Date(2026, 6, 4);
  const months =
    (target.getFullYear() - start.getFullYear()) * 12 +
    (target.getMonth() - start.getMonth());
  const fullText = `Loading ${months} months of friendship — till July 4 ❤️`;

  useEffect(() => {
    if (!transition) return;
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(t);
    }, 70);
    // Wait for typing to finish + a comfortable read pause
    const totalTypeMs = fullText.length * 70;
    const done = setTimeout(() => onOpen(), totalTypeMs + 2200);
    return () => {
      clearInterval(t);
      clearTimeout(done);
    };
  }, [transition, onOpen]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <GlowOrbs />
      <Stars count={100} />
      <FloatingHearts count={12} />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="font-serif text-5xl font-bold leading-tight md:text-7xl"
        >
          Welcome <span className="text-gradient-gold">Misri</span>{" "}
          <span className="emphasis-heart text-rose-400">❤️</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 max-w-xl text-lg text-muted-foreground"
        >
          Brace yourself, Misri. What's behind this door is going to{" "}
          <span className="text-rose-300">shock</span> you —
          every chat, every fight, every prayer you ever sent me,
          rebuilt into one place. Mind-blown is the goal. 🤍
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-12 grid w-full max-w-xl gap-4 sm:grid-cols-2"
        >
          <button
            onClick={() => setShowPopup(true)}
            className="glass rounded-2xl px-6 py-6 text-left transition hover:border-primary hover:shadow-glow"
          >
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Option 1
            </div>
            <div className="mt-2 font-serif text-xl">
              What do you want to know about me?
            </div>
          </button>
          <button
            onClick={() => setTransition(true)}
            className="rounded-2xl px-6 py-6 text-left text-primary-foreground shadow-glow transition hover:scale-[1.02]"
            style={{ background: "var(--gradient-gold)" }}
          >
            <div className="text-xs uppercase tracking-widest opacity-80">
              Option 2
            </div>
            <div className="mt-2 font-serif text-xl font-semibold">
              Open My Surprise →
            </div>
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 backdrop-blur-sm px-4"
            onClick={() => setShowPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.7, y: 30, rotate: -4 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-w-md rounded-3xl p-8 text-center shadow-glow"
            >
              <motion.div
                animate={{ rotate: [0, -15, 15, -10, 10, 0], y: [0, -6, 0] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="text-6xl"
              >
                😏
              </motion.div>
              <h3 className="mt-4 font-serif text-2xl font-semibold">
                Arey Misri… no cheating!
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Nenu ninnu chaala baga telusu 😉 — I knew you'd try the easy
                one first. But this surprise wasn't built for shortcuts.
              </p>
              <p className="mt-3 text-sm italic text-rose-300/90">
                The golden one is calling you ✨ — go on, open it.
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-primary/80">
                <span className="h-px w-8 bg-primary/40" />
                Hint: Option 2
                <span className="h-px w-8 bg-primary/40" />
              </div>
              <button
                onClick={() => setShowPopup(false)}
                className="mt-6 w-full rounded-xl py-2.5 font-semibold text-primary-foreground shadow-glow"
                style={{ background: "var(--gradient-gold)" }}
              >
                Okay, I'll behave 😅
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {transition && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-background/95 backdrop-blur-xl"
          >
            {Array.from({ length: 36 }).map((_, i) => (
              <span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full"
                style={{
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 53) % 100}%`,
                  background: "var(--gradient-gold)",
                  animation: `sparkle ${1.2 + (i % 5) * 0.3}s ease-in-out ${i * 0.05}s infinite`,
                  boxShadow: "0 0 12px oklch(0.85 0.16 80)",
                }}
              />
            ))}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mb-8"
            >
              <div
                className="h-24 w-24 rounded-full"
                style={{
                  background: "var(--gradient-gold)",
                  animation: "ring-glow 2s ease-in-out infinite",
                }}
              />
              <span
                className="absolute left-1/2 top-1/2 h-10 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-200"
                style={{ animation: "candle-flicker 1.2s ease-in-out infinite" }}
              />
            </motion.div>
            <p className="font-serif text-2xl text-gradient-gold md:text-3xl">
              {typed}
              <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-primary align-middle" />
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              For Misri, with love
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}