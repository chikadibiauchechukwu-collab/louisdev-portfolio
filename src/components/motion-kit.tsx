import { useRef, useState, type ReactNode } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, type MotionStyle } from "motion/react";

/** Subtle fade-and-rise as content enters the viewport (once). */
export function Reveal({ children, delay = 0, y = 18, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Nudges its child toward the pointer. Mouse only, and off for reduced motion. */
export function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  return (
    <motion.span
      ref={ref}
      style={{ x: sx, y: sy }}
      className="inline-block"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}

/** Section separator: a hairline that draws itself in, with a small accent mark at its centre. */
export function Divider() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  return (
    <div ref={ref} className="wrap" aria-hidden>
      <div className="relative flex items-center justify-center">
        <motion.span
          className="h-px w-full origin-center bg-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: inView ? 1 : 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.span
          className="absolute h-2 w-2 rotate-45 border border-accent bg-ink"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        />
      </div>
    </div>
  );
}

/** Image with a fallback chain and a fade-in. Put `.skeleton` on its container for the loading shimmer. */
export function SmartImage({ srcs, alt, className = "", style, width, height }: {
  srcs: string[]; alt: string; className?: string; style?: MotionStyle; width?: number; height?: number;
}) {
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(false);
  const failed = i >= srcs.length;
  if (failed) return null;
  return (
    <motion.img
      key={srcs[i]}
      src={srcs[i]}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      onLoad={(e) => {
        // YouTube serves a tiny placeholder instead of a 404 when a size is missing.
        if (e.currentTarget.naturalWidth <= 120 && i < srcs.length - 1) setI(i + 1);
        else setOk(true);
      }}
      onError={() => setI(i + 1)}
      style={style}
      className={`${className} transition-opacity duration-500 ${ok ? "opacity-100" : "opacity-0"}`}
    />
  );
}
