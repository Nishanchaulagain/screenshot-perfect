import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import clouds from "@/assets/clouds-over-runway.jpg.asset.json";
import goldenSun from "@/assets/golden-sun.jpg.asset.json";
import valley from "@/assets/kathmandu-himalaya.jpg.asset.json";
import runway from "@/assets/runway-aircraft.jpg.asset.json";
import terrace from "@/assets/terrace-guests.jpg.asset.json";
import { Hero } from "@/components/site/Hero";
import { Reveal } from "@/components/site/Reveal";
import { cta, Eyebrow, FacebookIcon, WhatsAppIcon } from "@/components/site/ui";
import { menuCategories } from "@/lib/menu";
import { mapDirectionsUrl, mapEmbedUrl, site, whatsappLink } from "@/lib/site";

const title = "Udan View Café — Taste the View | Gothatar, Kathmandu";
const description =
  "A terrace café in Gothatar, Kathmandu, with open views of the runway, the hills and the evening sky. Tea, coffee, momo, thukpa and more. Eat well, live well.";

// No og:image here: the photographs resolve to relative URLs, so hosting supplies the preview image.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const gallery = [
  {
    src: goldenSun.url,
    alt: "The sun setting behind the hills with an aircraft on the runway below, seen from Udan View Café",
    caption: "Sunset view is just awesome",
    span: "md:col-span-7",
    ratio: "aspect-[4/3]",
  },
  {
    src: runway.url,
    alt: "Passenger aircraft taxiing on the runway in front of misty hills, seen from the café",
    caption: "View lovers",
    span: "md:col-span-5 md:mt-28",
    ratio: "aspect-[4/5]",
  },
  {
    src: clouds.url,
    alt: "Golden light breaking through clouds above an aircraft on the runway",
    caption: "Today's view",
    span: "md:col-span-5",
    ratio: "aspect-[4/5]",
  },
  {
    src: valley.url,
    alt: "Kathmandu valley with the Boudhanath stupa beneath snow-capped Himalayan peaks",
    caption: "The valley beneath the Himalaya",
    span: "md:col-span-7 md:mt-28",
    ratio: "aspect-[4/3]",
  },
];

// The café's own words, taken from its Facebook posts. No customer reviews exist yet.
const ownWords = [
  "You just found your new favourite hangout spot.",
  "As winter started, enjoy your time in Udan View Café.",
  "A heartfelt welcome to all our dearest customers.",
];

function Index() {
  return (
    <>
      <Hero />

      {/* Welcome */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <Eyebrow className="text-gold-deep">Welcome</Eyebrow>
            <p className="mt-8 font-display text-5xl leading-[1.05] text-primary md:text-7xl">
              {site.motto.split(",")[0]},
              <br />
              <em>{site.motto.split(",")[1]?.trim()}.</em>
            </p>
          </Reveal>
          <Reveal delay={150} className="md:col-span-5 md:pt-16">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Udan means flight. From our terrace in {site.locality} you watch aircraft rise over
              the runway, clouds gather over the hills and the whole sky change colour — with
              something warm in your hands.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                ["Where", site.locality],
                ["Since", site.established],
                ["Known for", "The view"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="eyebrow text-[0.6rem] text-gold-deep">{k}</dt>
                  <dd className="mt-2 font-display text-2xl text-primary">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Food and drink */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow className="text-gold">Food &amp; drink</Eyebrow>
              <h2 className="mt-6 text-5xl md:text-7xl">On the table</h2>
            </div>
            <Link to="/menu" className={cta.outlineLight}>
              View the menu
            </Link>
          </Reveal>
          <ul className="mt-16 border-t border-cream/20">
            {menuCategories.map((c, i) => (
              <li key={c.id}>
                <Reveal delay={i * 60}>
                  <Link
                    to="/menu"
                    search={{ category: c.id }}
                    className="group flex items-baseline gap-6 border-b border-cream/20 py-6 transition-[padding] duration-500 hover:pl-4 md:py-8"
                  >
                    <span className="eyebrow w-8 text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-display text-3xl transition-colors duration-500 group-hover:text-gold md:text-5xl">
                      {c.name}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1}
                      className="size-7 shrink-0 self-center text-gold opacity-0 transition-all duration-500 group-hover:opacity-100"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-10 md:py-36">
        <div className="grid items-center gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <div className="overflow-hidden">
              <img
                src={terrace.url}
                alt="Guests on the terrace of Udan View Café looking out over the airport and the valley, beside a Nepali flag"
                width={1440}
                height={1077}
                loading="lazy"
                className="reveal-img aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={150} className="md:col-span-5">
            <Eyebrow className="text-gold-deep">Our story</Eyebrow>
            <h2 className="mt-6 text-5xl leading-[1.05] text-primary md:text-6xl">
              A table at the edge of the sky
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              We opened in {site.established} in {site.locality}, on the eastern side of Kathmandu,
              with one simple idea: a place where the view is part of the meal. Our terrace looks
              straight across the airfield to the hills beyond.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Come for a cup of tea and stay for the sunset. Friends, families and view lovers are
              all welcome.
            </p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cta.outline} mt-10`}
            >
              <FacebookIcon className="size-4" /> Follow our days
            </a>
          </Reveal>
        </div>
      </section>

      {/* Atmosphere */}
      <section id="atmosphere" className="scroll-mt-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <Reveal className="max-w-2xl">
            <Eyebrow className="text-gold-deep">Atmosphere</Eyebrow>
            <h2 className="mt-6 text-5xl leading-[1.05] text-primary md:text-7xl">
              Every hour, a different sky
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Photographs from our own terrace, as shared on our page.
            </p>
          </Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-12 md:gap-10">
            {gallery.map((g) => (
              <Reveal key={g.src} className={g.span}>
                <figure>
                  <div className="overflow-hidden">
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className={`reveal-img w-full object-cover ${g.ratio}`}
                    />
                  </div>
                  <figcaption className="mt-4 flex items-center gap-4 font-display text-xl italic text-primary">
                    <span aria-hidden className="h-px w-8 bg-gold-deep" />
                    {g.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* In our words */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <Eyebrow className="text-gold-deep">The experience</Eyebrow>
          <h2 className="mt-6 text-5xl text-primary md:text-6xl">In our own words</h2>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {ownWords.map((q, i) => (
            <Reveal key={q} delay={i * 120}>
              <blockquote className="border-t border-gold-deep/50 pt-8">
                <p className="font-display text-3xl leading-snug italic text-primary">“{q}”</p>
                <footer className="eyebrow mt-6 text-[0.62rem] text-muted-foreground">
                  {site.name}, on Facebook
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 flex flex-col items-start gap-6 border border-border bg-card p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <p className="max-w-xl font-display text-3xl text-primary">
            Been to see the view? We would love to hear how it was.
          </p>
          <a href={site.facebookReviews} target="_blank" rel="noopener noreferrer" className={cta.solid}>
            Leave a review
          </a>
        </Reveal>
      </section>

      {/* Visit */}
      <section id="visit" className="scroll-mt-24 bg-forest-deep text-cream">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <Reveal className="md:col-span-5">
            <Eyebrow className="text-gold">Visit</Eyebrow>
            <h2 className="mt-6 text-5xl leading-[1.05] md:text-7xl">Come for the sunset</h2>
            <ul className="mt-12 space-y-7 text-lg">
              <li className="flex gap-5">
                <MapPin aria-hidden strokeWidth={1} className="mt-1 size-6 shrink-0 text-gold" />
                <span>
                  {site.locality}
                  <br />
                  <span className="text-cream/70">{site.city}</span>
                </span>
              </li>
              <li className="flex gap-5">
                <Phone aria-hidden strokeWidth={1} className="mt-1 size-6 shrink-0 text-gold" />
                <a href={site.phoneHref} className="transition-colors hover:text-gold">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-5">
                <Mail aria-hidden strokeWidth={1} className="mt-1 size-6 shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-gold">
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-8 text-cream/70">
              {site.hours ?? "Planning a visit? Message us and we will tell you today's hours."}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsappLink("Hello Udan View Café! I would like to visit.")}
                target="_blank"
                rel="noopener noreferrer"
                className={cta.gold}
              >
                <WhatsAppIcon className="size-4" /> WhatsApp us
              </a>
              <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className={cta.outlineLight}>
                Get directions
              </a>
            </div>
          </Reveal>
          <Reveal delay={150} className="md:col-span-7">
            <iframe
              title="Map showing Udan View Café in Gothatar, Kathmandu"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full border-0 md:h-full md:min-h-[520px]"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
