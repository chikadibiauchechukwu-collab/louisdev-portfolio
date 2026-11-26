import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { profile } from "../data/content";
import { Magnetic } from "./motion-kit";
import CvButton from "./CvButton";

const ease = [0.16, 1, 0.3, 1] as const;
const lines = ["I build fast,", "considered interfaces", "for the web."];

export default function Hero() {
  let w = 0; // running word index so the reveal flows across lines
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end pb-14 pt-28 md:pb-20">
      <div className="wrap w-full">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-1.5 text-sm text-muted"
        >
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {profile.available}
        </motion.p>

        <h1 className="display text-[clamp(2.6rem,8.4vw,6.6rem)]">
          {lines.map((line) => (
            <span key={line} className="block pb-[0.08em] sm:whitespace-nowrap">
              {line.split(" ").map((word, j) => {
                const i = w++;
                return (
                  <span key={j} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={{ y: "110%", rotate: 3 }}
                      animate={{ y: 0, rotate: 0 }}
                      transition={{ duration: 0.95, delay: 0.12 + i * 0.07, ease }}
                    >
                      {word}
                      {j < line.split(" ").length - 1 ? "\u00A0" : ""}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8, ease }}
          className="mt-10 max-w-xl"
        >
          <p className="text-lg leading-relaxed text-muted">
            I'm {profile.legalName}, known as Louis Dev: a frontend engineer in {profile.location}. I work mainly with React,
            TypeScript and Tailwind CSS, and I care as much about how a site feels as how it's built.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent elev transition-colors hover:bg-accent-hover">
                View my work <ArrowDown size={16} aria-hidden />
              </a>
            </Magnetic>
            <Magnetic>
              <CvButton variant="hero" />
            </Magnetic>
          </div>
        </motion.div>
      </div>

      <motion.figure
        initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
        transition={{ delay: 0.6, duration: 1.2, ease }}
        className="absolute bottom-20 right-[max(1.25rem,calc((100vw-76rem)/2+3rem))] hidden w-52 xl:block"
      >
        <img
          src="/louis.webp"
          alt="Portrait of Louis Dev in a striped shirt against a dark grey studio backdrop"
          width={800}
          height={800}
          className="elev-lift aspect-square w-full rounded-sm object-cover object-top"
        />
      </motion.figure>
    </section>
  );
}
