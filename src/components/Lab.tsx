import { ArrowUpRight } from "lucide-react";
import { lab } from "../data/content";
import FeaturedVideos from "./FeaturedVideos";
import { Magnetic, Reveal } from "./motion-kit";
import { YouTube } from "./icons";

export default function Lab() {
  return (
    <section id="lab" className="section border-y border-line bg-raised">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="text-sm text-muted">Creative Lab</p>
            <h2 className="display h-section mt-3">{lab.name}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{lab.description}</p>
            <p className="mt-5 max-w-lg leading-relaxed text-muted">
              Alongside building for the web, I make animated explainers about the human body. It's the same habit as my frontend
              work: take something complex and make it clear and good to look at.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <a href={lab.subscribe} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-accent">
                  <YouTube className="h-4 w-4 text-accent-soft" /> Subscribe on YouTube <ArrowUpRight size={15} aria-hidden />
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="text-sm text-muted">What the channel covers</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {lab.topics.map((t) => (
                <li key={t} className="rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-accent">{t}</li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted">{lab.handle} on YouTube</p>
          </Reveal>
        </div>

        <FeaturedVideos />
      </div>
    </section>
  );
}
