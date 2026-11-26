import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Magnetic } from "./motion-kit";

export default function NotFound() {
  useEffect(() => {
    const prev = document.title;
    document.title = "Page not found | Louis Dev";
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex";
    document.head.appendChild(m);
    return () => { document.title = prev; m.remove(); };
  }, []);

  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5 pb-16 pt-24">
      <motion.p
        aria-hidden
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="display pointer-events-none absolute select-none text-[clamp(14rem,48vw,40rem)] leading-none text-line"
      >
        404
      </motion.p>
      <div className="relative max-w-xl text-center">
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="display text-5xl md:text-7xl">
          This page doesn't exist
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }} className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-muted">
          The link may be mistyped or the page may have moved. Head back to the portfolio, or jump straight to something I've made.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a href="/" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent elev transition-colors hover:bg-accent-hover">
              <ArrowLeft size={16} aria-hidden /> Back to home
            </a>
          </Magnetic>
          <Magnetic>
            <a href="/#work" className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/60 px-6 py-3 text-sm transition-colors hover:border-accent">
              See my work <ArrowUpRight size={15} aria-hidden />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="/#lab" className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/60 px-6 py-3 text-sm transition-colors hover:border-accent">
              Visit Viscerion Labs <ArrowUpRight size={15} aria-hidden />
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </main>
  );
}
