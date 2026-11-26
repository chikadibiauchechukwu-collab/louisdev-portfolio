import { motion } from "motion/react";
import { Reveal } from "./motion-kit";
import { process, services } from "../data/content";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="display h-section lg:sticky lg:top-28">What I can build with you</h2>
        </div>
        <ul className="lg:col-span-8">
          {services.map((s) => (
            <li key={s.name} className="group border-t border-line py-8 first:border-t-0 first:pt-0">
              <Reveal className="grid gap-4 md:grid-cols-5 md:gap-8">
                <h3 className="display text-2xl transition-colors group-hover:text-accent-soft md:col-span-2 md:text-3xl">{s.name}</h3>
                <div className="md:col-span-3">
                  <p className="leading-relaxed text-muted">{s.text}</p>
                  <p className="mt-3 text-sm text-paper/75">{s.points.join(", ")}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap mt-24 md:mt-32">
        <h3 className="display text-3xl md:text-4xl">How a project runs</h3>
        <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
          {process.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="border-t border-accent/60 pt-5"
            >
              <span className="display text-3xl text-accent-soft">{i + 1}</span>
              <h4 className="mt-3 text-lg font-medium">{s.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
