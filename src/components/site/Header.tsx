import { Link, useLocation } from "@tanstack/react-router";
import { Menu as MenuIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/logo.png.asset.json";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const linkClass =
  "eyebrow relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:scale-x-100";

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Only the home page opens on a photo; everywhere else the bar is solid from the start.
  const overPhoto = pathname === "/" && !scrolled;

  const nav = (
    <>
      <Link to="/" hash="story" className={linkClass}>
        Our Story
      </Link>
      <Link to="/menu" className={linkClass} activeProps={{ className: "after:scale-x-100" }}>
        Menu
      </Link>
      <Link to="/" hash="atmosphere" className={linkClass}>
        Atmosphere
      </Link>
      <Link to="/" hash="visit" className={linkClass}>
        Visit
      </Link>
      <Link to="/contact" className={linkClass} activeProps={{ className: "after:scale-x-100" }}>
        Contact
      </Link>
    </>
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        overPhoto
          ? "bg-transparent text-cream"
          : "border-b border-border bg-background/90 text-foreground backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-10">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${site.name} — home`}>
          <img
            src={logo.url}
            alt=""
            width={48}
            height={48}
            className="size-11 shrink-0 rounded-full ring-1 ring-gold/70 md:size-12"
          />
          <span className="min-w-0 leading-none">
            <span className="block truncate font-display text-xl font-medium tracking-wide md:text-2xl">
              Udan View
            </span>
            <span className={cn("eyebrow block text-[0.58rem]", overPhoto ? "text-gold" : "text-gold-deep")}>
              Café · Kathmandu
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {nav}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink("Hello Udan View Café! I would like to reserve a table.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "eyebrow hidden border px-5 py-3 transition-colors duration-500 sm:inline-block",
              overPhoto
                ? "border-cream/50 hover:bg-cream hover:text-forest-deep"
                : "border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground",
            )}
          >
            Reserve
          </a>
          <Sheet>
            <SheetTrigger
              className="flex size-11 items-center justify-center lg:hidden"
              aria-label="Open navigation"
            >
              <MenuIcon className="size-6" strokeWidth={1.25} />
            </SheetTrigger>
            <SheetContent side="right" className="border-forest bg-forest-deep text-cream">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <nav aria-label="Mobile" className="mt-16 flex flex-col gap-2 px-8">
                {[
                  { to: "/", hash: undefined, label: "Home" },
                  { to: "/", hash: "story", label: "Our Story" },
                  { to: "/menu", hash: undefined, label: "Menu" },
                  { to: "/", hash: "atmosphere", label: "Atmosphere" },
                  { to: "/", hash: "visit", label: "Visit" },
                  { to: "/contact", hash: undefined, label: "Contact" },
                ].map((l) => (
                  <SheetClose asChild key={l.label}>
                    <Link
                      to={l.to}
                      {...(l.hash ? { hash: l.hash } : {})}
                      className="border-b border-cream/15 py-4 font-display text-3xl transition-colors hover:text-gold"
                    >
                      {l.label}
                    </Link>
                  </SheetClose>
                ))}
                <a href={site.phoneHref} className="eyebrow mt-8 text-gold">
                  {site.phoneDisplay}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
