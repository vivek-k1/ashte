"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send, Globe } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import AkhadaImage from "@/components/AkhadaImage";
import { headOffice } from "@/lib/contact";

const subjectLabels: Record<string, string> = {
  affiliation: "State Affiliation",
  training: "Training / Coaching",
  events: "Events",
  other: "General Inquiry",
};

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subjectKey = String(data.get("subject") ?? "other");
    const subjectLabel = subjectLabels[subjectKey] ?? "General Inquiry";
    const message = String(data.get("message") ?? "").trim();

    const mailtoSubject = encodeURIComponent(
      `Ashtedu Akhada — ${subjectLabel} (${name})`,
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nSubject: ${subjectLabel}\n\n${message}`,
    );

    window.location.href = `mailto:${headOffice.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSent(true);
  }

  return (
    <section className="bg-charcoal-950 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading kicker="Head Office" title="Contact the Akhada" />
          <Reveal className="mt-8 space-y-5">
            <p className="flex items-start gap-3 text-parchment-300">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-saffron-500" />
              <span>
                <span className="block font-heading text-sm uppercase tracking-[0.18em] text-parchment-100">
                  {headOffice.name}
                </span>
                {headOffice.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </p>
            <p className="flex items-center gap-3 text-parchment-300">
              <Globe className="h-5 w-5 shrink-0 text-saffron-500" />
              <a
                href={headOffice.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-saffron-400"
              >
                {headOffice.websiteLabel}
              </a>
            </p>
            <p className="flex items-center gap-3 text-parchment-300">
              <Mail className="h-5 w-5 shrink-0 text-saffron-500" />
              <a href={`mailto:${headOffice.email}`} className="hover:text-saffron-400">
                {headOffice.email}
              </a>
            </p>
            <p className="flex items-start gap-3 text-parchment-300">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-saffron-500" />
              <span>
                <a href={headOffice.phoneHref} className="block hover:text-saffron-400">
                  Ph. {headOffice.phone}
                </a>
                <span className="mt-1 block">
                  M.{" "}
                  {headOffice.mobiles.map((mobile, i) => (
                    <span key={mobile.href}>
                      {i > 0 && " · "}
                      <a href={mobile.href} className="hover:text-saffron-400">
                        {mobile.label}
                      </a>
                    </span>
                  ))}
                </span>
              </span>
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <AkhadaImage
              src="/brand/federation-logo.png"
              alt="Ashtedu Mardani Akhada Federation of Bharat"
              label="Federation Logo"
              className="aspect-square w-full max-w-xs border border-charcoal-700 bg-charcoal-900 p-6"
              imgClassName="object-contain"
            />
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <form
            onSubmit={onSubmit}
            className="border border-charcoal-700 bg-charcoal-900 p-6 sm:p-8"
          >
            <label className="block">
              <span className="font-heading text-xs uppercase tracking-[0.3em] text-saffron-500">
                Full Name
              </span>
              <input
                required
                name="name"
                className="mt-2 w-full border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-parchment-100 outline-none focus:border-saffron-600"
              />
            </label>
            <label className="mt-5 block">
              <span className="font-heading text-xs uppercase tracking-[0.3em] text-saffron-500">
                Email
              </span>
              <input
                required
                type="email"
                name="email"
                className="mt-2 w-full border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-parchment-100 outline-none focus:border-saffron-600"
              />
            </label>
            <label className="mt-5 block">
              <span className="font-heading text-xs uppercase tracking-[0.3em] text-saffron-500">
                Subject
              </span>
              <select
                name="subject"
                className="mt-2 w-full border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-parchment-100 outline-none focus:border-saffron-600"
                defaultValue="affiliation"
              >
                <option value="affiliation">State Affiliation</option>
                <option value="training">Training / Coaching</option>
                <option value="events">Events</option>
                <option value="other">General Inquiry</option>
              </select>
            </label>
            <label className="mt-5 block">
              <span className="font-heading text-xs uppercase tracking-[0.3em] text-saffron-500">
                Message
              </span>
              <textarea
                required
                name="message"
                rows={5}
                className="mt-2 w-full resize-y border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-parchment-100 outline-none focus:border-saffron-600"
              />
            </label>

            <button
              type="submit"
              className="clip-blade-sm mt-6 inline-flex items-center gap-2 bg-saffron-600 px-7 py-3.5 font-heading text-sm font-semibold uppercase tracking-widest text-charcoal-950 transition-colors hover:bg-saffron-500"
            >
              Send Message <Send className="h-4 w-4" />
            </button>

            {sent && (
              <p className="mt-4 font-heading text-sm uppercase tracking-wider text-saffron-400">
                Message received — we will respond shortly.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
