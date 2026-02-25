import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { BMWModel } from "@/data/models";

interface Model3DViewerProps {
  model: BMWModel;
  view: "exterior" | "interior";
}

// Declare the <model-viewer> web component so TypeScript/JSX accepts it
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        src?: string;
        alt?: string;
        "camera-controls"?: boolean;
        "auto-rotate"?: boolean;
        "shadow-intensity"?: string | number;
        "interaction-prompt"?: string;
        "exposure"?: string | number;
        "field-of-view"?: string;
        "orbit-sensitivity"?: string | number;
        loading?: "auto" | "eager" | "lazy";
        reveal?: "auto" | "interaction" | "manual";
      };
    }
  }
}

const frameTransition = {
  type: "spring",
  damping: 22,
  stiffness: 210,
};

const Model3DViewer = ({ model, view }: Model3DViewerProps) => {
  const id = useId();
  const viewerRef = useRef<HTMLElement>(null);
  const [loadError, setLoadError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const src = model.threeD?.[view];
  const isEmbed = !!src && src.includes("sketchfab.com/models/");

  useEffect(() => {
    if (!src || !viewerRef.current) return;
    setLoadError(false);
    const el = viewerRef.current;

    const onLoad = () => setLoadError(false);
    const onError = () => setLoadError(true);

    el.addEventListener("load", onLoad);
    el.addEventListener("error", onError);
    return () => {
      el.removeEventListener("load", onLoad);
      el.removeEventListener("error", onError);
    };
  }, [src, retryKey]);

  if (!src) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-background/60 to-background/90 p-4 md:p-6">
        <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border/60 bg-muted/40 px-6 py-10 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            3D VIEW
          </p>
          <p className="text-sm text-muted-foreground">
            Add 3D model URLs for this car in the data (e.g. <span className="font-mono text-xs">{`/models/${model.id}-${view}.glb`}</span>
            ).
          </p>
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
      </div>
    );
  }

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-background/60 to-background/90 p-4 md:p-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="relative min-h-[280px] w-full overflow-hidden rounded-xl bg-black/60"
        style={{ aspectRatio: "16/9" }}
        initial={{ scale: 0.985 }}
        animate={{ scale: 1 }}
        transition={frameTransition}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(110deg, rgba(255,255,255,0) 15%, rgba(255,255,255,0.09) 50%, rgba(255,255,255,0) 85%)",
          }}
          initial={{ x: "-120%" }}
          animate={{ x: "130%" }}
          transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.5 }}
        />

        <AnimatePresence mode="wait">
          {loadError ? (
            <motion.div
              key={`error-${id}-${retryKey}`}
              className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-xl bg-muted/40 px-6 py-10 text-center"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                3D model could not be loaded
              </p>
              <p className="text-sm text-muted-foreground">
                Check your connection or try again. If using local files, ensure
                they exist in <span className="font-mono text-xs">public/models/</span>.
              </p>
              <button
                type="button"
                onClick={() => setRetryKey((k) => k + 1)}
                className="mt-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Retry
              </button>
            </motion.div>
          ) : isEmbed ? (
            <motion.iframe
              key={`${id}-${src}-${retryKey}`}
              src={src}
              title={`${model.model_name} ${view} 3D model`}
              className="block h-full w-full border-0"
              style={{ width: "100%", height: "100%", minHeight: "280px" }}
              loading="lazy"
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowFullScreen
              onLoad={() => setLoadError(false)}
              onError={() => setLoadError(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            />
          ) : (
            <motion.div
              key={`${id}-${src}-${retryKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="h-full w-full"
            >
              <model-viewer
                ref={viewerRef}
                id={id}
                src={src}
                alt={`${model.model_name} ${view} view`}
                camera-controls
                auto-rotate
                shadow-intensity="1"
                interaction-prompt="none"
                exposure="1.1"
                field-of-view="35deg"
                loading="eager"
                reveal="auto"
                style={{ width: "100%", height: "100%", minHeight: "280px" }}
                className="block h-full w-full"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
    </motion.div>
  );
};

export default Model3DViewer;

