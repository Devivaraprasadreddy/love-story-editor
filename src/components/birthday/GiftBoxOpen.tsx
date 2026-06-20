import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Heart, Sparkles } from "lucide-react";
import { Stars, GlowOrbs, FloatingHearts } from "./Particles";

export function GiftBoxOpen({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    setOpening(true);
    setTimeout(() => onOpen(), 2400);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <GlowOrbs />
      <Stars count={120} />
      <FloatingHearts count={14} />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-serif text-4xl font-bold md:text-6xl"
        >
          A little gift <span className="text-gradient-gold">for Misri</span>
          <span className="emphasis-heart ml-2 text-rose-400">❤</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-4 max-w-md text-base text-muted-foreground"
        >
          Tap the box to open your surprise…
        </motion.p>

        <div className="relative mt-14 h-56 w-56 md:h-72 md:w-72">
          {/* Box body */}
          <motion.button
            onClick={handleOpen}
            whileHover={{ scale: opening ? 1 : 1.04 }}
            whileTap={{ scale: 0.96 }}
            disabled={opening}
            className="absolute inset-0 flex items-center justify-center rounded-2xl shadow-glow"
            style={{ background: "var(--gradient-gold)" }}
            aria-label="Open gift box"
          >
            <Gift className="h-20 w-20 text-background" strokeWidth={2.4} />
          </motion.button>

          {/* Ribbon vertical */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-rose-400/90 mix-blend-screen" />

          {/* Lid */}
          <motion.div
            initial={{ y: 0, rotate: 0, opacity: 1 }}
            animate={opening ? { y: -180, rotate: -25, opacity: 0 } : {}}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="pointer-events-none absolute -top-6 left-1/2 h-10 w-[110%] -translate-x-1/2 rounded-xl shadow-glow"
            style={{ background: "var(--gradient-gold)" }}
          />

          {/* Bow */}
          <motion.div
            initial={{ scale: 1, y: 0 }}
            animate={opening ? { scale: 1.2, y: -200, opacity: 0 } : {}}
            transition={{ duration: 1.4 }}
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 text-rose-400"
          >
            <Heart className="h-12 w-12" fill="currentColor" />
          </motion.div>

          {/* Burst */}
          <AnimatePresence>
            {opening && (
              <>
                {Array.from({ length: 22 }).map((_, i) => {
                  const angle = (i / 22) * Math.PI * 2;
                  const dist = 180 + (i % 4) * 30;
                  return (
                    <motion.span
                      key={i}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                      animate={{
                        x: Math.cos(angle) * dist,
                        y: Math.sin(angle) * dist,
                        opacity: 0,
                        scale: 1.4,
                      }}
                      transition={{ duration: 1.6, ease: "easeOut" }}
                      className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        background:
                          i % 3 === 0
                            ? "var(--gradient-gold)"
                            : i % 3 === 1
                            ? "oklch(0.78 0.18 20)"
                            : "oklch(0.9 0.14 90)",
                        boxShadow: "0 0 12px oklch(0.85 0.16 80)",
                      }}
                    />
                  );
                })}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <Sparkles className="h-16 w-16 text-primary" />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: opening ? 1 : 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 font-serif text-xl text-gradient-gold"
        >
          Opening your surprise… ✨
        </motion.p>
      </div>
    </div>
  );
}
