import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import { lab } from "../data/content";
import { featuredShorts, shortThumbs, shortUrl, type Short } from "../data/videos";
import { Magnetic, Reveal, SmartImage } from "./motion-kit";
import { YouTube } from "./icons";

function ShortCard({ s, n }: { s: Short; n: number }) {
  const num = String(n + 1).padStart(2, "0");
  const label = s.title ?? `Featured Short ${num}`;
  return (
    // Every second card sits lower on desktop for a quiet editorial rhythm.
    <Reveal delay={0.08 * n} className={n % 2 === 1 ? "lg:mt-12" : ""}>
      <motion.a
        href={shortUrl(s.id)}
        target="_blank"
        rel="noreferrer"
        aria-label={`Watch ${label} on YouTube (opens in a new tab)`}
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="group elev-lift relative block overflow-hidden rounded-2xl border border-line bg-ink transition-colors duration-300 hover:border-accent"
      >
        {/* 9:16, the native Shorts format. YouTube's 4:3 thumbnail is cropped to the vertical frame. */}
        <div className="skeleton aspect-[9/16]">
          <SmartImage
            srcs={shortThumbs(s.id)}
            alt=""
            width={480}
            height={360}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transform-none"
          />
        </div>

        {/* Bottom-only scrim keeps the label legible on any thumbnail, in light and dark. */}
        <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" aria-hidden />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[0.7rem] font-medium text-white backdrop-blur sm:left-4 sm:top-4">
          <YouTube className="h-3.5 w-3.5" /> Short {num}
        </span>

        <span className="absolute inset-0 grid place-items-center" aria-hidden>
          <span className="grid h-11 w-16 place-items-center rounded-2xl bg-accent text-on-accent shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-20">
            <Play size={24} fill="currentColor" />
          </span>
        </span>

        <span className="absolute inset-x-0 bottom-0 p-3.5 text-white sm:p-5">
          <span className="display block text-lg leading-tight sm:text-xl">{label}</span>
          <span className="mt-2 inline-flex items-center gap-1 text-xs text-white/80 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-white">
            Watch on YouTube <ArrowUpRight size={13} aria-hidden />
          </span>
        </span>
      </motion.a>
    </Reveal>
  );
}

export default function FeaturedVideos() {
  return (
    <div className="mt-20 md:mt-28">
      <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <p className="text-sm text-muted">Featured videos</p>
          <h3 className="display mt-3 text-4xl sm:text-5xl md:text-6xl">
            <span className="block">Beyond the Code.</span>
            <span className="block italic text-accent-soft">Into the World of Creation.</span>
          </h3>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Beyond building digital experiences, I create cinematic educational content exploring the fascinating science of the
            human body through Viscerion Labs.
          </p>
          <div className="mt-7">
            <Magnetic>
              <a
                href={lab.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-accent py-2.5 pl-2.5 pr-6 text-sm font-medium text-on-accent elev transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-accent-hover"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-on-accent/15">
                  <YouTube className="h-[18px] w-[18px]" />
                </span>
                Explore Viscerion Labs
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-16 lg:grid-cols-4 lg:gap-7" aria-label="Featured YouTube Shorts">
        {featuredShorts.map((s, n) => (
          <li key={s.id}>
            <ShortCard s={s} n={n} />
          </li>
        ))}
      </ul>
    </div>
  );
}
