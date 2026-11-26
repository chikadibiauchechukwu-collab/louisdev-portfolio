import { Download, FileText } from "lucide-react";
import { cv } from "../data/content";

type Variant = "hero" | "accent" | "nav" | "menu";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-medium transition-[transform,box-shadow,background-color,border-color,color] duration-300 active:scale-[0.98]";

// Every colour comes from the theme tokens, so each variant works in light, dark, high-contrast and every accent.
const styles: Record<Variant, string> = {
  // Inverse pill: light on dark theme, dark on light theme. Stands out beside the accent "View my work" button.
  hero: "bg-paper py-2.5 pl-2.5 pr-5 text-sm text-ink elev-lift hover:-translate-y-0.5",
  accent: "bg-accent py-2.5 pl-2.5 pr-5 text-sm text-on-accent elev hover:bg-accent-hover hover:-translate-y-0.5",
  nav: "border border-line py-1.5 pl-1.5 pr-4 text-sm text-paper hover:border-accent",
  menu: "border border-line py-2 pl-2 pr-6 text-base text-paper hover:border-accent",
};

const chip: Record<Variant, string> = {
  hero: "bg-ink/15",
  accent: "bg-on-accent/15",
  nav: "bg-accent/15 text-accent-soft",
  menu: "bg-accent/15 text-accent-soft",
};

const size: Record<Variant, string> = { hero: "h-9 w-9", accent: "h-9 w-9", nav: "h-7 w-7", menu: "h-9 w-9" };

type Props = { variant?: Variant; label?: string; className?: string; onClick?: () => void };

/** Downloads the real CV PDF, saved as Anyanwu-Chikadibia-Uchechukwu-CV.pdf. */
export default function CvButton({ variant = "hero", label, className = "", onClick }: Props) {
  const text = label ?? (variant === "nav" ? "CV" : "Download my CV");
  const showMeta = variant === "hero" || variant === "accent";
  return (
    <a
      href={cv.url}
      download={cv.fileName}
      type="application/pdf"
      onClick={onClick}
      aria-label={variant === "nav" ? "Download my CV (PDF)" : undefined}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {/* Soft light sweep on hover. Hidden for reduced motion. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -translate-x-full skew-x-[-18deg] bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--color-ink)_22%,transparent),transparent)] transition-transform duration-700 ease-out group-hover:translate-x-[320%] motion-reduce:hidden"
      />
      <span className={`relative grid shrink-0 place-items-center rounded-full ${size[variant]} ${chip[variant]}`}>
        <FileText size={variant === "nav" ? 14 : 18} strokeWidth={1.75} aria-hidden />
      </span>
      <span className="relative">{text}</span>
      {showMeta && (
        <>
          <span className={`relative rounded-md px-1.5 py-0.5 text-[0.65rem] font-semibold tracking-wider ${chip[variant]}`} aria-hidden>
            PDF
          </span>
          <Download size={16} className="relative transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
        </>
      )}
    </a>
  );
}
