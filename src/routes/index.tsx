import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Login } from "@/components/birthday/Login";
import { Welcome } from "@/components/birthday/Welcome";
import { Dashboard } from "@/components/birthday/Dashboard";
import { GiftBoxOpen } from "@/components/birthday/GiftBoxOpen";
import { SurpriseIntro } from "@/components/birthday/SurpriseIntro";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Journey of Misri & Reddy" },
      { name: "description", content: "A cinematic birthday surprise for Misritha — built with love by Reddy." },
      { property: "og:title", content: "The Journey of Misri & Reddy" },
      { property: "og:description", content: "A cinematic birthday surprise for Misritha — built with love by Reddy." },
    ],
  }),
  component: Index,
});

function Index() {
  const [stage, setStage] = useState<"gift" | "intro" | "login" | "welcome" | "dashboard">("gift");
  return (
    <AnimatePresence mode="wait">
      {stage === "gift" && (
        <motion.div
          key="gift"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <GiftBoxOpen onOpen={() => setStage("intro")} />
        </motion.div>
      )}
      {stage === "intro" && (
        <motion.div
          key="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SurpriseIntro onDone={() => setStage("login")} />
        </motion.div>
      )}
      {stage === "login" && (
        <motion.div
          key="login"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Login onSuccess={() => setStage("welcome")} />
        </motion.div>
      )}
      {stage === "welcome" && (
        <motion.div
          key="welcome"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Welcome onOpen={() => setStage("dashboard")} />
        </motion.div>
      )}
      {stage === "dashboard" && (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Dashboard />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
