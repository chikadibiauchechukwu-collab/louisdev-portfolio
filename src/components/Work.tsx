import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, SmartImage } from "./motion-kit";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data/content";
import { GitHub } from "./icons";

// The screenshot drifts slowly inside its frame, like the page scrolling.
function Shot({ p }: { p: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  return (
    <div ref={ref} className="elev-lift overflow-hidden rounded-md border border-line bg-raised transition-[border-color,transform,box-shadow] duration-500 group-hover:-translate-y-1 group-hover:border-accent">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-3 truncate text-xs text-muted">{p.live.replace("https://", "")}</span>
      </div>
      <div className="skeleton relative aspect-[1.9/1] overflow-hidden">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <SmartImage srcs={[p.image]} alt={`Screenshot of the ${p.title} website`} width={1333} height={631} style={{ y, scale: 1.1 }} className="h-full w-full object-cover object-top" />
        </div>
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-on-accent opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 translate-y-2 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          Open live site <ArrowUpRight size={13} aria-hidden />
        </span>
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <Reveal className="mb-16 max-w-2xl md:mb-24">
          <h2 className="display h-section">Selected work</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Three sites I designed and built. Each links to the live version and its source code.
          </p>
        </Reveal>

        <div className="space-y-24 md:space-y-36">
          {projects.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
              >
                <a href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} live site`} className="group block rounded-md">
                  <Shot p={p} />
                </a>
              </motion.div>

              <div className="lg:col-span-5">
                <p className="flex items-center gap-3 text-sm text-muted">
                  {p.kind}
                  {p.concept && (
                    <span className="rounded-full border border-accent/50 px-2.5 py-0.5 text-xs text-accent-soft">Concept project</span>
                  )}
                </p>
                <h3 className="display mt-3 text-4xl md:text-5xl">{p.title}</h3>
                <p className="mt-5 leading-relaxed text-muted">{p.summary}</p>
                <p className="mt-6 text-sm text-paper/80">{p.stack.join(", ")}</p>
                <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm">
                  <a href={p.live} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1.5">
                    Visit live site <ArrowUpRight size={15} />
                  </a>
                  <a href={p.repo} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1.5 text-muted hover:text-paper">
                    <GitHub className="h-4 w-4" /> Source code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
