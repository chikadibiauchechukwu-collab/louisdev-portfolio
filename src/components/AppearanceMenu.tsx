import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Monitor, Moon, Palette, Sun } from "lucide-react";
import { ACCENTS, setAccent, setHighContrast, setMode, usePrefs, type Mode } from "../lib/preferences";

// Radio group with roving tabindex and arrow-key navigation.
function Radios<T extends string>({
  label, value, options, onChange, className = "",
}: {
  label: string;
  value: T;
  options: { id: T; label: string; node: ReactNode }[];
  onChange: (v: T) => void;
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + options.length) % options.length;
    onChange(options[n].id);
    refs.current[n]?.focus();
  };
  return (
    <div role="radiogroup" aria-label={label} className={className}>
      {options.map((o, i) => (
        <button
          key={o.id}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          aria-label={o.label}
          tabIndex={value === o.id ? 0 : -1}
          onClick={() => onChange(o.id)}
          onKeyDown={(e) => move(e, i)}
          data-on={value === o.id}
          className="group"
        >
          {o.node}
        </button>
      ))}
    </div>
  );
}

export default function AppearanceMenu() {
  const prefs = usePrefs();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const accentName = ACCENTS.find((a) => a.id === prefs.accent)!.name;

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>('[role="radio"][tabindex="0"]')?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    const onDown = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, [open]);

  const modes: { id: Mode; label: string; Icon: typeof Sun }[] = [
    { id: "light", label: "Light", Icon: Sun },
    { id: "dark", label: "Dark", Icon: Moon },
    { id: "system", label: "System", Icon: Monitor },
  ];

  return (
    <div ref={wrap} className="sm:relative">
      <button
        ref={trigger}
        type="button"
        aria-label="Appearance settings"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="grid h-10 w-10 place-items-center rounded-full border border-line text-paper transition-colors hover:border-accent data-[open=true]:border-accent"
        data-open={open}
      >
        <Palette size={18} aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id={id}
            role="dialog"
            aria-label="Appearance settings"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{ transformOrigin: "top right" }}
            className="elev-lift absolute right-5 top-[4.25rem] z-50 w-[min(20rem,calc(100vw-2.5rem))] rounded-xl border border-line bg-raised p-5 sm:right-0 sm:top-[calc(100%+0.75rem)]"
          >
            <h2 className="display text-xl">Appearance</h2>

            <p className="mt-5 text-sm text-muted">Mode</p>
            <Radios
              label="Color mode"
              value={prefs.mode}
              onChange={setMode}
              className="mt-2 grid grid-cols-3 gap-1 rounded-lg border border-line p-1"
              options={modes.map(({ id: m, label, Icon }) => ({
                id: m,
                label,
                node: (
                  <span className="flex w-full items-center justify-center gap-1.5 rounded-md px-2 py-2 text-sm text-muted transition-colors group-hover:text-paper group-data-[on=true]:bg-accent group-data-[on=true]:text-on-accent">
                    <Icon size={15} aria-hidden /> {label}
                  </span>
                ),
              }))}
            />

            <p className="mt-5 flex items-baseline justify-between text-sm text-muted">
              Accent <span className="text-paper" aria-live="polite">{accentName}</span>
            </p>
            <Radios
              label="Accent color"
              value={prefs.accent}
              onChange={setAccent}
              className="mt-3 flex justify-between"
              options={ACCENTS.map((a) => ({
                id: a.id,
                label: a.name,
                node: (
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full ring-offset-2 ring-offset-raised transition-transform group-hover:scale-110 group-data-[on=true]:ring-2 group-data-[on=true]:ring-paper"
                    style={{ background: a.swatch[prefs.theme] }}
                  >
                    {prefs.accent === a.id && <Check size={16} color={prefs.theme === "dark" ? "#0e0e10" : "#ffffff"} aria-hidden />}
                  </span>
                ),
              }))}
            />

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
              <div>
                <p className="text-sm">High contrast</p>
                <p className="text-xs text-muted">Stronger text and borders</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.highContrast}
                aria-label="High contrast"
                onClick={() => setHighContrast(!prefs.highContrast)}
                className="relative h-6 w-11 shrink-0 rounded-full border border-line bg-ink transition-colors data-[on=true]:border-accent data-[on=true]:bg-accent"
                data-on={prefs.highContrast}
              >
                <span
                  className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-paper transition-transform data-[on=true]:translate-x-5 data-[on=true]:bg-on-accent"
                  data-on={prefs.highContrast}
                />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
