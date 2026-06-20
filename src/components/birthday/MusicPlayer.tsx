import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link2, Music2, Pause, Play, Upload } from "lucide-react";
import { motion } from "framer-motion";

export function MusicPlayer() {
  const [src, setSrc] = useState<string | null>(null);
  const [name, setName] = useState<string>("");
  const [playing, setPlaying] = useState(false);
  const [showUrl, setShowUrl] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const ref = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("music_src");
    const sname = localStorage.getItem("music_name");
    if (saved) {
      setSrc(saved);
      setName(sname || "Your song");
    }
  }, []);

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const d = r.result as string;
      setSrc(d);
      setName(f.name);
      try {
        localStorage.setItem("music_src", d);
        localStorage.setItem("music_name", f.name);
      } catch {
        /* quota */
      }
    };
    r.readAsDataURL(f);
  };

  const onUrl = (e: FormEvent) => {
    e.preventDefault();
    const v = urlInput.trim();
    if (!v) return;
    setSrc(v);
    const fname = v.split("/").pop() || "Linked song";
    setName(fname);
    try {
      localStorage.setItem("music_src", v);
      localStorage.setItem("music_name", fname);
    } catch {
      /* quota */
    }
    setUrlInput("");
    setShowUrl(false);
  };

  const toggle = () => {
    if (!ref.current) return;
    if (playing) {
      ref.current.pause();
      setPlaying(false);
    } else {
      ref.current.play();
      setPlaying(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 z-40 flex flex-col items-stretch gap-2 rounded-2xl glass px-3 py-2 shadow-glow"
    >
      <div className="flex items-center gap-2">
        <button
          onClick={toggle}
          disabled={!src}
          className="flex h-9 w-9 items-center justify-center rounded-full text-primary-foreground disabled:opacity-40"
          style={{ background: "var(--gradient-gold)" }}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <div className="hidden text-xs sm:block max-w-[140px] truncate text-muted-foreground">
          <Music2 className="mr-1 inline h-3 w-3" />
          {name || "No song"}
        </div>
        <button
          onClick={() => setShowUrl((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
          aria-label="Paste URL"
        >
          <Link2 className="h-4 w-4" />
        </button>
        <label className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
          <Upload className="h-4 w-4" />
          <input type="file" accept="audio/*" className="hidden" onChange={onFile} />
        </label>
      </div>
      {showUrl && (
        <form onSubmit={onUrl} className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1">
          <input
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Paste audio URL (.mp3)"
            className="w-44 bg-transparent px-2 py-1 text-xs outline-none placeholder:text-muted-foreground/70"
            autoFocus
          />
          <button
            type="submit"
            className="rounded-full px-3 py-1 text-[11px] font-semibold text-primary-foreground"
            style={{ background: "var(--gradient-gold)" }}
          >
            Play
          </button>
        </form>
      )}
      {src && (
        <audio
          ref={ref}
          src={src}
          
          loop
          onEnded={() => setPlaying(false)}
        />
      )}
    </motion.div>
  );
}