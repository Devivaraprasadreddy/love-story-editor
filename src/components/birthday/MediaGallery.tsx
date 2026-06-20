import { useRef, useState, type DragEvent, type ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Download, Heart, X, Image as ImageIcon, Video as VideoIcon } from "lucide-react";
import { useLocalStorage } from "./useLocalStorage";

export type GalleryItem = { id: string; data: string; name: string; fav: boolean; type: string; builtIn?: boolean };

export function MediaGallery({
  storageKey,
  categories,
  accept,
  kind,
  initialItems = {},
}: {
  storageKey: string;
  categories: string[];
  accept: string;
  kind: "image" | "video";
  initialItems?: Record<string, GalleryItem[]>;
}) {
  const [active, setActive] = useState(categories[0]);
  const [items, setItems] = useLocalStorage<Record<string, GalleryItem[]>>(storageKey, {});
  const list = [...(initialItems[active] ?? []), ...(items[active] ?? [])];
  const localList = items[active] ?? [];
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const arr = Array.from(files);
    Promise.all(
      arr.map(
        (f) =>
          new Promise<GalleryItem>((res) => {
            const r = new FileReader();
            r.onload = () =>
              res({
                id: crypto.randomUUID(),
                data: r.result as string,
                name: f.name,
                fav: false,
                type: f.type,
              });
            r.readAsDataURL(f);
          }),
      ),
    ).then((newItems) => {
      setItems({ ...items, [active]: [...localList, ...newItems] });
    });
  };

  const toggleFav = (id: string) => {
    setItems({
      ...items,
      [active]: localList.map((it) => (it.id === id ? { ...it, fav: !it.fav } : it)),
    });
  };

  const removeItem = (id: string) => {
    setItems({ ...items, [active]: localList.filter((it) => it.id !== id) });
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-1.5 text-xs transition ${
              active === c
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
        className="glass mb-6 rounded-2xl border-2 border-dashed border-border/70 p-8 text-center transition hover:border-primary"
      >
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          {kind === "image" ? (
            <ImageIcon className="h-6 w-6 text-primary" />
          ) : (
            <VideoIcon className="h-6 w-6 text-primary" />
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          Drag &amp; drop {kind === "image" ? "photos" : "videos"} here, or
        </p>
        <button
          onClick={() => inputRef.current?.click()}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/25"
        >
          <Upload className="h-4 w-4" /> Upload to “{active}”
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          className="hidden"
          onChange={(e: ChangeEvent<HTMLInputElement>) => handleFiles(e.target.files)}
        />
      </div>

      {list.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No {kind === "image" ? "photos" : "videos"} yet in “{active}”.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {list.map((it) => (
            <motion.div
              key={it.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-card"
            >
              {kind === "image" ? (
                <img
                  src={it.data}
                  alt={it.name}
                  className="h-full w-full cursor-pointer object-cover transition group-hover:scale-105"
                  onClick={() => setLightbox(it)}
                />
              ) : (
                <video
                  src={it.data}
                  className="h-full w-full cursor-pointer object-cover"
                  onClick={() => setLightbox(it)}
                />
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent p-2 opacity-0 transition group-hover:opacity-100">
                <button
                  onClick={() => toggleFav(it.id)}
                  className="rounded-full bg-black/40 p-1.5 backdrop-blur"
                  aria-label="Favorite"
                >
                  <Heart
                    className={`h-4 w-4 ${it.fav ? "fill-rose-400 text-rose-400" : "text-white"}`}
                  />
                </button>
                <a
                  href={it.data}
                  download={it.name}
                  className="rounded-full bg-black/40 p-1.5 backdrop-blur"
                  aria-label="Download"
                >
                  <Download className="h-4 w-4 text-white" />
                </a>
                {!it.builtIn && (
                  <button
                    onClick={() => removeItem(it.id)}
                    className="rounded-full bg-black/40 p-1.5 backdrop-blur"
                    aria-label="Remove"
                  >
                    <X className="h-4 w-4 text-white" />
                  </button>
                )}
              </div>
              {it.fav && (
                <Heart className="absolute top-2 right-2 h-4 w-4 fill-rose-400 text-rose-400" />
              )}
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
          >
            {kind === "image" ? (
              <motion.img
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                src={lightbox.data}
                alt={lightbox.name}
                className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-glow"
              />
            ) : (
              <video
                src={lightbox.data}
                controls
                autoPlay
                className="max-h-[90vh] max-w-[90vw] rounded-2xl"
              />
            )}
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white backdrop-blur hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}