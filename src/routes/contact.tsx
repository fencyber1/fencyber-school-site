import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm, PageHero, Section } from "@/components/school-shared";
import { JsonLd, MAP_EMBED_URL, MAPS_URL, ADDRESS_SHORT, HOURS_SHORT, PHONE_DISPLAY, SITE_EMAIL, SITE_NAME, faqSchema, seoPage } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seoPage({
      title: "Contact Admissions — Your School Name",
      description:
        "Contact admissions at Your School Name in Ghana — call, email, or send an enquiry about joining our Creche to JHS school.",
      path: "/contact",
    }),
  component: Contact,
});

const cards = [
  [Phone, "Call", PHONE_DISPLAY, "#"],
  [Mail, "Email", SITE_EMAIL, `mailto:${SITE_EMAIL}`],
  [MapPin, "Visit", ADDRESS_SHORT, MAPS_URL],
  [Clock, "Hours", HOURS_SHORT, "#hours"],
] as const;

function Contact() {
  return (
    <main>
      <JsonLd data={faqSchema} />
      <PageHero
        eyebrow="Contact admissions"
        title="Let’s talk about what your child needs next."
        intro="Choose the way that feels easiest — call, email, or visit us in Accra."
      />
      <Section eyebrow="Get in touch" title="A helpful answer is one step away.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cards.map(([Icon, title, text, href]) => {
            const I = Icon as typeof Phone;
            return (
              <a
                key={title}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="rounded-lg border border-ink/10 bg-surface p-6 transition-transform hover:-translate-y-1"
              >
                <I className="size-6 text-action" />
                <h2 className="mt-4 text-lg font-black">{title}</h2>
                <p className="mt-2 break-words text-sm text-ink-soft">{text}</p>
              </a>
            );
          })}
        </div>
      </Section>
      <Section eyebrow="Find us" title="A central Accra location.">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div id="hours" className="space-y-4">
            <div className="rounded-lg border border-ink/10 bg-surface p-6">
              <MapPin className="size-5 text-action" />
              <p className="mt-3 font-bold">{SITE_NAME}</p>
              <p className="mt-1 text-sm text-ink-soft">{ADDRESS_SHORT}</p>
              <p className="mt-1 text-sm text-ink-soft">{HOURS_SHORT}</p>
              <a href="#" className="mt-2 block text-sm font-bold text-ink hover:underline">Call {PHONE_DISPLAY}</a>
            </div>
            <p className="text-sm leading-relaxed text-ink-soft">
              The map below is centred on Accra and is for orientation only.{" "}
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="font-bold text-ink hover:underline">
                Open in OpenStreetMap
              </a>
              .
            </p>
          </div>
          <div className="overflow-hidden rounded-lg border border-ink/10 bg-surface">
            <iframe
              title="Map of Accra, Ghana"
              src={MAP_EMBED_URL}
              width="100%"
              height="360"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[360px] w-full border-0"
            />
          </div>
        </div>
      </Section>
      <section className="bg-ink py-16 text-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-action">Enquiry form</p>
            <h2 className="mt-2 text-3xl font-black">How can we help?</h2>
            <p className="mt-4 max-w-lg text-paper/70">
              Ask about availability, programs, fees, support, or visiting the school.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-paper/15 bg-paper/10 p-5">
                <MapPin className="size-5 text-action" />
                <p className="mt-3 font-bold">{SITE_NAME}</p>
                <p className="mt-1 text-sm text-paper/60">{ADDRESS_SHORT}</p>
                <p className="mt-1 text-sm text-paper/60">{HOURS_SHORT}</p>
                <span className="mt-2 block text-sm font-bold text-paper">{PHONE_DISPLAY}</span>
              </div>
              <div className="rounded-lg border border-paper/15 bg-paper/10 p-5">
                <Mail className="size-5 text-action" />
                <p className="mt-3 font-bold">Email</p>
                <p className="mt-1 break-words text-sm text-paper/60">{SITE_EMAIL}</p>
                <p className="mt-3 text-xs text-paper/50">Demo details — replace before launch.</p>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
