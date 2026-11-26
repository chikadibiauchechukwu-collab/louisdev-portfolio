import { useState, type FormEvent } from "react";
import { ArrowUpRight, Loader2, Mail, MessageCircle } from "lucide-react";
import { Magnetic, Reveal } from "./motion-kit";
import { profile, socials } from "../data/content";
import { GitHub, LinkedIn, XIcon, YouTube } from "./icons";

const field =
  "mt-2 w-full rounded-md border border-line bg-raised px-4 py-3 text-base text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "opening" | "sent">("idle");

  // No backend is needed: this opens the visitor's email app with the message filled in.
  // To receive submissions directly, swap this for a Formspree/Resend endpoint.
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Project enquiry from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`);
    setStatus("opening");
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
    }, 650);
  }

  const links = [
    { href: socials.github, label: "GitHub", Icon: GitHub },
    { href: socials.linkedin, label: "LinkedIn", Icon: LinkedIn },
    { href: socials.x, label: "X", Icon: XIcon },
    { href: socials.youtube, label: "YouTube", Icon: YouTube },
  ];

  return (
    <section id="contact" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <h2 className="display h-section">Have a project in mind?</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Tell me what you're making. I'm open to freelance and remote work, and I'll reply to your message personally.
          </p>
          <ul className="mt-10 space-y-4 text-base">
            <li>
              <a href={`mailto:${profile.email}`} className="link-u inline-flex items-center gap-3">
                <Mail size={18} className="text-accent-soft" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={socials.whatsapp} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-3">
                <MessageCircle size={18} className="text-accent-soft" /> Message on WhatsApp <ArrowUpRight size={15} />
              </a>
            </li>
          </ul>
          <ul className="mt-10 flex gap-3">
            {links.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-paper"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <form onSubmit={submit} className="lg:col-span-7" aria-label="Contact form">
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block text-sm">
              Full name
              <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="block text-sm">
              Email address
              <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
            </label>
          </div>
          <label className="mt-6 block text-sm">
            Project details
            <textarea name="message" required minLength={10} rows={6} className={`${field} resize-y`} placeholder="What are you building, and when do you need it?" />
          </label>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Magnetic>
              <button type="submit" disabled={status === "opening"} className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-medium text-on-accent elev transition-colors hover:bg-accent-hover disabled:opacity-80">
                {status === "opening" ? (<><Loader2 size={16} className="animate-spin" aria-hidden /> Preparing your email</>) : "Send message"}
              </button>
            </Magnetic>
            {status === "sent" && (
              <p role="status" className="text-sm text-muted">
                Your email app should open with the message ready to send.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
