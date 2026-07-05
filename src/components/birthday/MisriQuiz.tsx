import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight, Check, Download, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { sendResponseEmail } from "./downloadMedia";

type Q =
  | { id: string; type: "choice"; q: string; options: string[]; locked?: number }
  | { id: string; type: "text"; q: string; placeholder: string };

const QUESTIONS: Q[] = [
  {
    id: "q1_interest",
    type: "choice",
    q: "Have you ever had any interest on me?",
    options: ["Yes", "No"],
  },
  {
    id: "q2_loved",
    type: "text",
    q: "Tell me genuinely — did you ever love me, even a little? (please be honest)",
    placeholder: "Just type what your heart says…",
  },
  {
    id: "q3_howmuch",
    type: "choice",
    q: "How much did you love me?",
    options: ["Not at all", "A little", "A lot", "More than you'll ever know"],
  },
  {
    id: "q4_chance",
    type: "choice",
    q: "Is there any chance you would join into my life?",
    options: ["Yes", "Maybe one day", "I need time", "No"],
  },
  {
    id: "q5_meet",
    type: "choice",
    q: "If I ever call you to meet for just 5–10 minutes, are you okay with that?",
    options: ["Yes, anytime", "Only sometimes", "No"],
  },
  {
    id: "q6_share",
    type: "text",
    q: "I want to share something with you directly — when can I?",
    placeholder: "Pick a time / day that works for you…",
  },
  {
    id: "q7_happy",
    type: "text",
    q: "If you feel happier without me, you can choose a better person than me. I only want you to be happy every single day. Tell me what you really think…",
    placeholder: "Your honest thoughts, Misri…",
  },
  {
    id: "q8_bad",
    type: "choice",
    q: "I am a bad person in everyone's story.",
    options: ["Yes, 100%"],
    locked: 0,
  },
];

const REDDY_EMAIL = "devivaraprasadreddyk@gmail.com";

const RESPONSES: Record<string, { positive: string[]; negative: string[]; neutral: string[]; any: string[] }> = {
  q1_interest: {
    positive: ["Misri 😭❤ 'yes' annaave… naa heart stadium lo fireworks start ayyaayi! Idi confession kanna pedda gift."],
    negative: ["Okay madam 💔 honest 'no' kuda gift laage teesukunta — nee truth ki naa respect eppudu undi."],
    neutral: [],
    any: [],
  },
  q2_loved: {
    positive: ["Aa one line chaalu Misri 🤍 — naa 20 months waiting ki aa answer oka temple bell laaga vinipistundi."],
    negative: ["Truth cheppinanduku thanks Misri 🥺 — naa kosam nuvvu emotion ledhu antey, ee website inka pure friendship ga undipotundi."],
    neutral: ["Confused answer kuda valid Misri ✨ — feelings ki timeline undadhu, naaku ardhamayyindi."],
    any: [],
  },
  q3_howmuch: {
    positive: ["'A lot' / 'More than you'll ever know' — Misri, ee maatalu naa life lo gold medal laanti maatalu 🥇❤"],
    negative: ["'Not at all' eh? Okay Misri 😅 — naa side love okkate untey kuda, friendship ni nenu kapadukuntaa."],
    neutral: ["'A little' kuda chaalu Misri 🌸 — chinna spark unte aa spark perigi nakshatram avvachu."],
    any: [],
  },
  q4_chance: {
    positive: ["'Yes' annaave?! 😭🎉 Misri ee one word kosame nenu 20 months waited — naa kallu chemma ga ayyaayi."],
    negative: ["'No' ayina parledhu Misri 💔 — nuvvu happy ga unte aa happiness e naaku enough."],
    neutral: ["Time tisukko Misri ⏳ — nenu ekkado povatledu, idhe chote untaanu."],
    any: [],
  },
  q5_meet: {
    positive: ["'Anytime' antunnaava Misri?! 🥹 Ee one yes ki nenu Hyderabad nundi flight kuda book chestha right now."],
    negative: ["Okay Misri, meet vaddu ante kuda nee decision ni nenu respect chestha 🤍 — door eppudu open ga untundi."],
    neutral: ["'Sometimes' chaalu Misri 🌙 — okka coffee, okka 5 nimishaalu chaalu nenu naa heart anta cheppadaniki."],
    any: [],
  },
  q6_share: {
    positive: [],
    negative: [],
    neutral: [],
    any: ["Aa time/day naa calendar lo gold pen tho gurthu pettukuntaa Misri 📅❤ — adi roju kosam wait chestha."],
  },
  q7_happy: {
    positive: [],
    negative: [],
    neutral: [],
    any: ["Misri… nee happiness only naa goal 🤍 — nee answer chusi nenu naa next step decide chesukuntaa, no pressure."],
  },
  q8_bad: {
    positive: [],
    negative: [],
    neutral: [],
    any: ["Haha okay accepted 😅💔 — naa side story lo nenu villain ayina, nee story lo nenu okka good chapter ayithe chaalu Misri."],
  },
};

function responseFor(questionId: string, answer: string) {
  const bucket = RESPONSES[questionId];
  if (!bucket) return "Answer saved Misri 💌";
  const v = answer.toLowerCase();
  const isNeg = v.includes("not at all") || v.trim() === "no" || v.startsWith("no ") || v.includes("never") || v.includes("don't") || v.includes("dont");
  const isPos = v.includes("yes") || v.includes("anytime") || v.includes("a lot") || v.includes("more than") || v.includes("100") || v.includes("love");
  const isNeu = v.includes("maybe") || v.includes("sometimes") || v.includes("time") || v.includes("a little") || v.includes("little");
  const pick = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
  if (isPos && bucket.positive.length) return pick(bucket.positive);
  if (isNeg && bucket.negative.length) return pick(bucket.negative);
  if (isNeu && bucket.neutral.length) return pick(bucket.neutral);
  if (bucket.any.length) return pick(bucket.any);
  if (bucket.positive.length) return pick(bucket.positive);
  return "Answer received Misri 💌 — Reddy will read this 100 times.";
}

export function MisriQuiz() {
  const [step, setStep] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [askNext, setAskNext] = useState(true);
  const [burst, setBurst] = useState(0);
  const [reaction, setReaction] = useState("");

  const current = QUESTIONS[step];
  const total = QUESTIONS.length;
  const value = current ? answers[current.id] ?? "" : "";
  const canNext = !!value.trim();

  const choose = (val: string) => {
    setAnswers((a) => ({ ...a, [current.id]: val }));
    setReaction(responseFor(current.id, val));
    setBurst((b) => b + 1);
  };

  const next = () => {
    if (!canNext) return;
    if (step + 1 >= total) {
      submit();
      return;
    }
    setStep(step + 1);
    setReaction("");
    setAskNext(true);
  };

  const submit = async () => {
    setSubmitting(true);
    const flat: Record<string, string> = {};
    QUESTIONS.forEach((q, i) => {
      flat[`Q${i + 1}. ${q.q}`] = answers[q.id] ?? "";
    });
    const finalAnswers = { ...answers };
    const payload = {
      answers: finalAnswers,
      submitted_at: new Date().toISOString(),
      user_agent: navigator.userAgent,
    };
    const emailBody = Object.entries(flat)
      .map(([q, v]) => `${q}\n→ ${v}`)
      .join("\n\n");

    // 1) Send email FIRST — so nothing else can block delivery.
    try {
      await sendResponseEmail("Misri quiz answers 💌", {
        submitted_at: payload.submitted_at,
        ...flat,
        "All quiz answers": emailBody,
      });
    } catch (e) {
      console.warn("[quiz] email failed", e);
    }
    // 2) Best-effort save to Cloud DB.
    try {
      await supabase.from("quiz_answers" as never).insert(payload as never);
    } catch {
      /* table not ready — keep silent */
    }
    try {
      localStorage.setItem("misri_quiz_answers", JSON.stringify(payload));
    } catch {
      /* quota */
    }
    setSubmitting(false);
    setDone(true);
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(answers, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "misri_answers.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const mailto = () => {
    const body = Object.entries(answers)
      .map(
        ([k, v]) =>
          `${QUESTIONS.find((q) => q.id === k)?.q ?? k}\n→ ${v}\n`,
      )
      .join("\n");
    window.location.href = `mailto:${REDDY_EMAIL}?subject=${encodeURIComponent(
      "Misri's honest answers 💌",
    )}&body=${encodeURIComponent(body)}`;
  };

  if (!accepted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass mx-auto max-w-xl rounded-3xl p-8 text-center shadow-glow"
      >
        <Heart className="mx-auto h-10 w-10 text-rose-400" fill="currentColor" />
        <h3 className="mt-3 font-serif text-2xl font-semibold text-gradient-gold">
          A few honest questions, only for you 💌
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          No skipping, no shortcuts. One question at a time — please answer
          each one from your heart. Your answers stay safe and reach only me.
        </p>
        <button
          onClick={() => setAccepted(true)}
          className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-primary-foreground shadow-glow"
          style={{ background: "var(--gradient-gold)" }}
        >
          I'm ready, Reddy <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>
    );
  }

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass mx-auto max-w-xl rounded-3xl p-10 text-center shadow-glow"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full"
          style={{ background: "var(--gradient-gold)" }}
        >
          <Heart className="h-8 w-8 text-background" fill="currentColor" />
        </motion.div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-gradient-gold">
          Thank you, Misri 🤍
        </h3>
        <p className="mt-3 text-sm text-muted-foreground">
          Your answers are saved. I'll read every word.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={mailto}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm hover:bg-white/20"
          >
            <Mail className="h-4 w-4" /> Email these answers
          </button>
          <button
            onClick={downloadJson}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm hover:bg-white/20"
          >
            <Download className="h-4 w-4" /> Download a copy
          </button>
        </div>
      </motion.div>
    );
  }




  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress */}
      <div className="mb-6 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
        <span>
          Question {step + 1} / {total}
        </span>
        <div className="ml-3 h-1 flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={false}
            animate={{ width: `${((step + 1) / total) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="h-full"
            style={{ background: "var(--gradient-gold)" }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step > 0 && askNext === true && !value && (
          <motion.div
            key={`gate-${step}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass mb-4 rounded-2xl p-4 text-center text-sm italic text-muted-foreground"
          >
            Are you interested in reading the next question? ✨
          </motion.div>
        )}

        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 60, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -60, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          className="glass relative overflow-hidden rounded-3xl p-8 shadow-glow"
        >
          {/* Sparkle burst on choose */}
          <AnimatePresence>
            {burst > 0 && (
              <motion.div
                key={burst}
                initial={{ opacity: 0.9 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="pointer-events-none absolute inset-0"
              >
                {Array.from({ length: 14 }).map((_, i) => (
                  <span
                    key={i}
                    className="absolute h-1.5 w-1.5 rounded-full"
                    style={{
                      left: `${(i * 53) % 100}%`,
                      top: `${(i * 37) % 100}%`,
                      background: "var(--gradient-gold)",
                      boxShadow: "0 0 10px oklch(0.85 0.16 80)",
                      animation: `sparkle 1s ease-out ${i * 0.04}s both`,
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-xs uppercase tracking-widest text-primary/80">
            For Misri · Honest answer please
          </p>
          <h4 className="mt-3 font-serif text-2xl font-semibold leading-snug md:text-3xl">
            {current.q}
          </h4>

          {current.type === "choice" ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {current.options.map((opt, i) => {
                const selected = value === opt;
                const locked =
                  typeof current.locked === "number" && current.locked === i;
                return (
                  <motion.button
                    key={opt}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      if (locked) {
                        choose(opt);
                      } else {
                        choose(opt);
                      }
                    }}
                    className={`relative rounded-2xl border px-5 py-4 text-left transition ${
                      selected
                        ? "border-primary bg-white/10 shadow-glow"
                        : "border-border bg-white/5 hover:border-primary/60"
                    }`}
                  >
                    <span className="font-medium">{opt}</span>
                    {selected && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute right-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full text-background"
                        style={{ background: "var(--gradient-gold)" }}
                      >
                        <Check className="h-4 w-4" />
                      </motion.span>
                    )}
                    {locked && (
                      <span className="absolute bottom-2 right-3 text-[10px] uppercase tracking-widest text-primary/70">
                        default · locked 🙂
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <textarea
              value={value}
              onChange={(e) =>
                setAnswers((a) => ({ ...a, [current.id]: e.target.value }))
              }
              onBlur={(e) => setReaction(responseFor(current.id, e.target.value))}
              placeholder={current.placeholder}
              rows={5}
              className="mt-5 w-full resize-none rounded-2xl border border-border bg-white/5 px-4 py-3 text-base outline-none placeholder:text-muted-foreground/60 focus:border-primary"
            />
          )}

          <AnimatePresence>
            {reaction && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-5 rounded-2xl border border-primary/25 bg-white/10 p-4 text-sm italic leading-relaxed text-rose-100 shadow-glow"
              >
                {reaction}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-xs italic text-muted-foreground">
              No skipping — please answer honestly 🤍
            </span>
            <motion.button
              whileHover={{ scale: canNext ? 1.04 : 1 }}
              whileTap={{ scale: canNext ? 0.96 : 1 }}
              onClick={next}
              disabled={!canNext || submitting}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow disabled:opacity-40"
              style={{ background: "var(--gradient-gold)" }}
            >
              {step + 1 === total
                ? submitting
                  ? "Sending…"
                  : "Submit ❤"
                : "Next"}{" "}
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
