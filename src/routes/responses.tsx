import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/responses")({
  component: ResponsesPage,
  head: () => ({
    meta: [{ title: "Misri Responses · Reddy Only" }],
  }),
});

const PASSCODE = "reddy0407";

function ResponsesPage() {
  const [ok, setOk] = useState(false);
  const [pw, setPw] = useState("");
  const [quiz, setQuiz] = useState<any[]>([]);
  const [surprise, setSurprise] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!ok) return;
    setLoading(true);
    (async () => {
      try {
        const [q, s] = await Promise.all([
          (supabase.from("quiz_answers" as never) as any)
            .select("*")
            .order("submitted_at", { ascending: false }),
          (supabase.from("surprise_responses" as never) as any)
            .select("*")
            .order("created_at", { ascending: false }),
        ]);
        setQuiz(q.data ?? []);
        setSurprise(s.data ?? []);
      } catch (e: any) {
        setErr(e?.message ?? "failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, [ok]);

  if (!ok) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pw === PASSCODE) setOk(true);
            else setErr("Wrong passcode");
          }}
          className="w-full max-w-sm space-y-4 rounded-2xl border border-white/10 p-6"
        >
          <h1 className="text-xl font-semibold">Reddy · Responses</h1>
          <p className="text-sm text-white/60">Enter your passcode to view Misri's answers.</p>
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="passcode"
            className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 outline-none"
          />
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button className="w-full rounded-lg bg-rose-500 py-2 font-semibold">Unlock</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">💌 Misri's Responses</h1>
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-white/10 px-3 py-1.5 text-sm"
        >
          Refresh
        </button>
      </div>
      {loading && <p>Loading…</p>}
      {err && <p className="text-red-400">{err}</p>}

      <section>
        <h2 className="text-xl font-semibold mb-3">Quiz answers ({quiz.length})</h2>
        <div className="space-y-3">
          {quiz.map((row, i) => (
            <div key={i} className="rounded-xl border border-white/10 p-4 bg-white/5">
              <p className="text-xs text-white/50 mb-2">
                {row.submitted_at ?? row.created_at}
              </p>
              <pre className="whitespace-pre-wrap text-sm">
                {JSON.stringify(row.answers ?? row, null, 2)}
              </pre>
            </div>
          ))}
          {!quiz.length && !loading && <p className="text-white/60">No quiz submissions yet.</p>}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Surprise / guest-book ({surprise.length})</h2>
        <div className="space-y-3">
          {surprise.map((row, i) => (
            <div key={i} className="rounded-xl border border-white/10 p-4 bg-white/5">
              <p className="text-xs text-white/50 mb-2">{row.created_at}</p>
              <pre className="whitespace-pre-wrap text-sm">
                {JSON.stringify(row, null, 2)}
              </pre>
            </div>
          ))}
          {!surprise.length && !loading && (
            <p className="text-white/60">No surprise responses yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
