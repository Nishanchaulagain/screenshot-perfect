import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { Reveal } from "@/components/site/Reveal";
import { cta, Eyebrow, FacebookIcon, WhatsAppIcon } from "@/components/site/ui";
import { mapDirectionsUrl, mapEmbedUrl, site, whatsappLink } from "@/lib/site";

const title = "Contact & Location — Udan View Café, Gothatar, Kathmandu";
const description =
  "Find Udan View Café in Gothatar, Kathmandu. Call or WhatsApp +977 970-0175006, email us, or send an enquiry.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="bg-forest-deep pt-36 pb-20 text-cream md:pt-48 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Eyebrow className="rise-in text-gold">Contact</Eyebrow>
          <h1 className="rise-in mt-6 text-7xl leading-none md:text-9xl" style={{ animationDelay: "120ms" }}>
            Say <em className="text-gold">hello</em>
          </h1>
          <p className="rise-in mt-8 max-w-xl text-lg text-cream/80" style={{ animationDelay: "240ms" }}>
            Reservations, gatherings or a simple question — we are happy to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <Reveal className="md:col-span-5">
          <h2 className="text-4xl text-primary md:text-5xl">Reach us directly</h2>
          <ul className="mt-10 space-y-7 text-lg">
            <li className="flex gap-5">
              <MapPin aria-hidden strokeWidth={1} className="mt-1 size-6 shrink-0 text-gold-deep" />
              <span>
                {site.locality}
                <br />
                <span className="text-muted-foreground">{site.city}</span>
              </span>
            </li>
            <li className="flex gap-5">
              <Phone aria-hidden strokeWidth={1} className="mt-1 size-6 shrink-0 text-gold-deep" />
              <a href={site.phoneHref} className="transition-colors hover:text-gold-deep">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-5">
              <Mail aria-hidden strokeWidth={1} className="mt-1 size-6 shrink-0 text-gold-deep" />
              <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-gold-deep">
                {site.email}
              </a>
            </li>
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={whatsappLink("Hello Udan View Café!")}
              target="_blank"
              rel="noopener noreferrer"
              className={cta.solid}
            >
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className={cta.outline}>
              <FacebookIcon className="size-4" /> Facebook
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="md:col-span-7">
          <h2 className="text-4xl text-primary md:text-5xl">Send an enquiry</h2>
          <ContactForm />
        </Reveal>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="text-4xl text-primary md:text-5xl">Find the terrace</h2>
            <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className={cta.outline}>
              Open in Google Maps
            </a>
          </div>
          <iframe
            title="Map showing Udan View Café in Gothatar, Kathmandu"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-10 h-[460px] w-full border-0"
          />
        </div>
      </section>
    </>
  );
}
