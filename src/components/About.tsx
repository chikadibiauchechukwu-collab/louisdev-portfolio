import { ExternalLink } from "lucide-react";
import { cv, journey, profile, stack } from "../data/content";
import { Magnetic, Reveal } from "./motion-kit";
import CvButton from "./CvButton";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <h2 className="display h-section">Engineering with a designer's eye</h2>
          <div className="mt-8 space-y-5 leading-relaxed text-muted">
            <p>
              I'm {profile.legalName}, and I go by Louis Dev. I'm based in {profile.location}, building websites with React,
              TypeScript and Tailwind CSS.
            </p>
            <p>
              I got here by learning from people who were generous with their time, and by building things until they worked. I
              think the best products come from understanding both the person using them and the code behind them.
            </p>
          </div>
          <h3 className="mt-12 text-sm text-muted">Tools I work with</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {stack.map((s) => (
              <li key={s} className="rounded-full border border-line px-3.5 py-1.5 text-sm transition-colors hover:border-accent">
                {s}
              </li>
            ))}
          </ul>

          <Reveal y={14} className="mt-12">
            <aside aria-labelledby="cv-heading" className="rounded-2xl border border-line bg-raised p-6 elev sm:p-7">
              <h3 id="cv-heading" className="display text-2xl">
                Curriculum vitae
              </h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-muted">Education</dt>
                  <dd className="mt-1 leading-relaxed">
                    {cv.education}
                    <span className="text-muted"> · {cv.educationLevel}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Experience</dt>
                  <dd className="mt-1 leading-relaxed">{cv.experience}</dd>
                </div>
                <div>
                  <dt className="text-muted">Seeking</dt>
                  <dd className="mt-1 leading-relaxed">{cv.seeking}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Magnetic>
                  <CvButton variant="accent" />
                </Magnetic>
                <a href={cv.url} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1.5 text-sm text-muted hover:text-paper">
                  View online <ExternalLink size={14} aria-hidden />
                </a>
              </div>
            </aside>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <h3 className="display text-3xl md:text-4xl">How I got here</h3>
          <ol className="mt-10 border-l border-line">
            {journey.map((j) => (
              <li key={j.title} className="relative pb-10 pl-8 last:pb-0">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-ink" aria-hidden />
                <Reveal y={12}>
                  <h4 className="text-lg font-medium">{j.title}</h4>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{j.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
