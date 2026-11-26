import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import AppearanceMenu from "./AppearanceMenu";
import CvButton from "./CvButton";

const links = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "lab", label: "Creative Lab" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      // The active section is the last one whose top has passed a line 35% down the viewport.
      const line = window.innerHeight * 0.35;
      let cur: string | null = null;
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= line) cur = l.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);
  return active;
}

export default function Header({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(home);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between">
          <a href="/#top" className="display text-xl" aria-label="Louis Dev, back to top">
            Louis Dev
          </a>
          <nav aria-label="Primary" className="ml-auto mr-6 hidden items-center gap-8 text-sm md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`/#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative py-1 transition-colors hover:text-paper ${active === l.id ? "text-paper" : "text-muted"}`}
              >
                {l.label}
                {active === l.id && (
                  <motion.span layoutId="nav-active" className="absolute inset-x-0 -bottom-0.5 h-px bg-accent" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <CvButton variant="nav" className="mr-1 hidden lg:inline-flex" />
            <ThemeToggle />
            <AppearanceMenu />
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {home && <motion.div className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-accent" style={{ scaleX: progress }} aria-hidden />}
      </header>

      {/* Outside the header: its backdrop blur would otherwise trap this fixed panel inside the header's box. */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 bg-ink md:hidden"
          >
            <ul className="wrap flex h-full flex-col justify-center gap-2 pb-16">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 + 0.05 * i, duration: 0.4 }}>
                  <a
                    href={`/#${l.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === l.id ? "true" : undefined}
                    className={`display flex items-center gap-4 py-2 text-5xl ${active === l.id ? "text-accent-soft" : ""}`}
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 + 0.05 * links.length, duration: 0.4 }} className="mt-6">
                <CvButton variant="menu" label="Download my CV" onClick={() => setOpen(false)} />
              </motion.li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
