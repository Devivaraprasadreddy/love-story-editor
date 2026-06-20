import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, User, Heart, Sparkles } from "lucide-react";
import { Stars, GlowOrbs } from "./Particles";

const USER = "Misrithamisri";
const PASS = "Misritha@0407";
const WRONG_POPUPS = [
  "No cheating Misri 😤 Reddy already guessed this attempt!",
  "Ayyayyo wrong password 🙈 secret door says: try with heart, not shortcuts.",
  "Caught you madam 😂 this is private surprise, not public bus ticket.",
  "No no no… password ki feelings undali, guessing ki kaadhu 😌",
];

export function Login({ onSuccess }: { onSuccess: () => void }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState("");
  const [shake, setShake] = useState(0);
  const [success, setSuccess] = useState(false);
  const [funnyPopup, setFunnyPopup] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (u.trim() === USER && p === PASS) {
      setErr("");
      setSuccess(true);
      setTimeout(() => onSuccess(), 1800);
    } else {
      setErr("Oops! Wrong credentials, Misri 🙈 — try again ❤️");
      setFunnyPopup(WRONG_POPUPS[shake % WRONG_POPUPS.length]);
      setShake((s) => s + 1);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <GlowOrbs />
      <Stars count={120} />
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <motion.div
          key={shake}
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={
            err
              ? { opacity: 1, x: [0, -14, 14, -10, 10, -6, 0], scale: 1, y: 0 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: err ? 0.5 : 0.9, ease: "easeOut" }}
          className="glass w-full max-w-md rounded-3xl p-8 shadow-glow"
        >
          <div className="mb-6 text-center">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mx-auto mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full"
              style={{ background: "var(--gradient-gold)" }}
            >
              <Heart className="h-7 w-7 text-background" fill="currentColor" />
            </motion.div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-gradient-gold">
              The Journey of Misri &amp; Reddy
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              A private space. Only for you ❤️
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">
                Username
              </span>
              <div className="flex items-center gap-2 rounded-xl border border-border bg-input/30 px-3 py-2.5 focus-within:border-primary">
                <User className="h-4 w-4 text-muted-foreground" />
                <input
                  value={u}
                  onChange={(e) => setU(e.target.value)}
                  className="w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground/60"
                  placeholder="Enter username"
                  autoComplete="off"
                />
              </div>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">
                Password
              </span>
              <div className="flex items-center gap-2 rounded-xl border border-border bg-input/30 px-3 py-2.5 focus-within:border-primary">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <input
                  type="password"
                  value={p}
                  onChange={(e) => setP(e.target.value)}
                  className="w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground/60"
                  placeholder="Enter password"
                />
              </div>
            </label>
            {err && (
              <p className="text-center text-sm text-destructive">{err}</p>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full rounded-xl py-3 text-base font-semibold text-primary-foreground shadow-glow"
              style={{ background: "var(--gradient-gold)" }}
            >
              Enter the Surprise
            </motion.button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground/70">
            Made with love · For Misri
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {funnyPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-background/70 px-4 backdrop-blur-sm"
            onClick={() => setFunnyPopup("")}
          >
            <motion.div
              initial={{ scale: 0.7, rotate: -5, y: 35 }}
              animate={{ scale: 1, rotate: 0, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 230, damping: 17 }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-w-sm rounded-3xl p-7 text-center shadow-glow"
            >
              <div className="text-6xl">🚨😏</div>
              <h2 className="mt-4 font-serif text-2xl text-gradient-gold">No cheating popup!</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{funnyPopup}</p>
              <button
                onClick={() => setFunnyPopup("")}
                className="mt-6 w-full rounded-xl py-2.5 font-semibold text-primary-foreground shadow-glow"
                style={{ background: "var(--gradient-gold)" }}
              >
                Okay okay, I'll try properly 😅
              </button>
            </motion.div>
          </motion.div>
        )}
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-background/95 backdrop-blur-xl"
          >
            {Array.from({ length: 32 }).map((_, i) => (
              <span
                key={i}
                className="absolute h-2 w-2 rounded-full"
                style={{
                  left: `${(i * 41) % 100}%`,
                  top: `${(i * 59) % 100}%`,
                  background: "var(--gradient-gold)",
                  boxShadow: "0 0 14px oklch(0.85 0.16 80)",
                  animation: `sparkle ${1 + (i % 5) * 0.25}s ease-in-out ${i * 0.04}s infinite`,
                }}
              />
            ))}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full"
                style={{ background: "var(--gradient-gold)" }}
              >
                <Sparkles className="h-10 w-10 text-background" />
              </motion.div>
              <h2 className="mt-6 font-serif text-3xl text-gradient-gold">
                No cheating check passed, Misri ❤
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Login success! Now the real mind-blow website is opening…
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
