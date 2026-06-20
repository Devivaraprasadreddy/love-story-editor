import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Stars({ count = 80 }: { count?: number }) {
  const [stars, setStars] = useState<{ x: number; y: number; s: number; d: number }[]>([]);
  useEffect(() => {
    setStars(
      Array.from({ length: count }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 2 + 0.5,
        d: Math.random() * 4 + 2,
      })),
    );
  }, [count]);
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {stars.map((st, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s,
            height: st.s,
            boxShadow: `0 0 ${st.s * 4}px white`,
            animation: `twinkle ${st.d}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function FloatingHearts({ count = 18 }: { count?: number }) {
  const [hearts, setHearts] = useState<{ x: number; delay: number; size: number; dur: number }[]>(
    [],
  );
  useEffect(() => {
    setHearts(
      Array.from({ length: count }, () => ({
        x: Math.random() * 100,
        delay: Math.random() * 8,
        size: Math.random() * 18 + 14,
        dur: Math.random() * 8 + 8,
      })),
    );
  }, [count]);
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {hearts.map((h, i) => (
        <span
          key={i}
          className="absolute text-rose-400"
          style={{
            left: `${h.x}%`,
            bottom: "-10vh",
            fontSize: h.size,
            animation: `float-heart ${h.dur}s linear ${h.delay}s infinite`,
            filter: "drop-shadow(0 0 8px oklch(0.7 0.2 10 / 0.6))",
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}

export function GlowOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full"
        style={{ background: "radial-gradient(circle, oklch(0.6 0.25 340 / 0.35), transparent 70%)" }}
        animate={{ x: [0, 80, 0], y: [0, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 h-[40rem] w-[40rem] rounded-full"
        style={{ background: "radial-gradient(circle, oklch(0.7 0.2 30 / 0.3), transparent 70%)" }}
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}