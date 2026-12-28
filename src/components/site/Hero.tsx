import { Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import sunset from "@/assets/sunset-runway.jpg.asset.json";
import { site } from "@/lib/site";
import { cta } from "./ui";

const HeroScene = lazy(() => import("./HeroScene"));

export function Hero() {
  // The 3D layer is browser-only and skipped for visitors who prefer reduced motion.
  const [show3d, setShow3d] = useState(false);
  useEffect(() => {
    setShow3d(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-forest-deep text-cream">
      <img
        src={sunset.url}
        alt="Sunset over the runway and the hills, seen from Udan View Café in Gothatar, Kathmandu"
        width={1920}
        height={1440}
        fetchPriority="high"
        decoding="async"
        className="hero-drift absolute inset-0 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/35 to-forest-deep/45" />
      {show3d && (
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      )}

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-40 md:px-10 md:pb-28">
        <p className="eyebrow rise-in flex items-center gap-4 text-gold">
          <span aria-hidden className="h-px w-10 bg-gold" />
          {site.locality} · {site.city}
        </p>
        <h1
          className="rise-in mt-6 font-display text-[clamp(3.6rem,11vw,9.5rem)] leading-[0.9] font-medium"
          style={{ animationDelay: "150ms" }}
        >
          Taste <em className="font-normal text-gold">the</em> view.
        </h1>
        <div
          className="rise-in mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          style={{ animationDelay: "350ms" }}
        >
          <p className="max-w-md text-lg leading-relaxed text-cream/85">
            A terrace café above the runway, where aircraft lift into the evening and the hills
            of the valley turn to gold.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/menu" className={cta.gold}>
              Explore the menu
            </Link>
            <Link to="/" hash="visit" className={cta.outlineLight}>
              Find us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
