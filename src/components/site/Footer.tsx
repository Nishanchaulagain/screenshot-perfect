import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png.asset.json";
import { site, whatsappLink } from "@/lib/site";
import { FacebookIcon, WhatsAppIcon } from "./ui";

const link = "transition-colors duration-300 hover:text-gold";

export function Footer() {
  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src={logo.url}
              alt="Udan View Café logo"
              width={96}
              height={96}
              loading="lazy"
              className="size-24 rounded-full ring-1 ring-gold/60"
            />
            <p className="mt-8 max-w-sm font-display text-4xl leading-tight italic text-cream/90">
              {site.motto}.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-6 space-y-3 text-cream/80">
              <li><Link to="/" hash="story" className={link}>Our Story</Link></li>
              <li><Link to="/menu" className={link}>Menu</Link></li>
              <li><Link to="/" hash="atmosphere" className={link}>Atmosphere</Link></li>
              <li><Link to="/" hash="visit" className={link}>Visit</Link></li>
              <li><Link to="/contact" className={link}>Contact</Link></li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow text-gold">Find us</p>
            <address className="mt-6 space-y-3 not-italic text-cream/80">
              <p>{site.locality}, {site.city}</p>
              <p><a href={site.phoneHref} className={link}>{site.phoneDisplay}</a></p>
              <p><a href={`mailto:${site.email}`} className={link}>{site.email}</a></p>
            </address>
            <div className="mt-8 flex gap-3">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Udan View Café on Facebook"
                className="flex size-11 items-center justify-center border border-cream/30 transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-forest-deep"
              >
                <FacebookIcon className="size-5" />
              </a>
              <a
                href={whatsappLink("Hello Udan View Café!")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Udan View Café on WhatsApp"
                className="flex size-11 items-center justify-center border border-cream/30 transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-forest-deep"
              >
                <WhatsAppIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-cream/15 pt-8 text-sm text-cream/60 sm:flex-row sm:justify-between">
          <p>© {site.name}. Established {site.established}.</p>
          <p className="eyebrow text-[0.62rem]">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
