import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { cta, Eyebrow, WhatsAppIcon } from "@/components/site/ui";
import { menuCategories } from "@/lib/menu";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const title = "Menu — Udan View Café, Gothatar, Kathmandu";
const description =
  "The Udan View Café menu: tea and coffee, snacks, momo, main course, noodles and thukpa, drinks and bar.";

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const c = search["category"];
    return typeof c === "string" && c ? { category: c } : {};
  },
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
  component: MenuPage,
});

const chip =
  "eyebrow shrink-0 border px-5 py-3 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep";

function MenuPage() {
  const { category } = Route.useSearch();
  const active = menuCategories.find((c) => c.id === category);
  const shown = active ? [active] : menuCategories;

  return (
    <>
      <section className="bg-forest-deep pt-36 pb-20 text-cream md:pt-48 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Eyebrow className="rise-in text-gold">Udan View Café</Eyebrow>
          <h1 className="rise-in mt-6 text-7xl leading-none md:text-9xl" style={{ animationDelay: "120ms" }}>
            The <em className="text-gold">menu</em>
          </h1>
          <p className="rise-in mt-8 max-w-xl text-lg text-cream/80" style={{ animationDelay: "240ms" }}>
            From the first cup of tea to the last plate of momo — choose a section below.
          </p>
        </div>
      </section>

      <nav
        aria-label="Menu sections"
        className="sticky top-[68px] z-30 border-b border-border bg-background/95 backdrop-blur-md md:top-[72px]"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-4 md:px-10">
          <Link
            to="/menu"
            search={{}}
            resetScroll={false}
            aria-current={active ? undefined : "true"}
            className={cn(chip, active ? "border-border text-muted-foreground hover:border-primary hover:text-primary" : "border-primary bg-primary text-primary-foreground")}
          >
            All
          </Link>
          {menuCategories.map((c) => {
            const on = active?.id === c.id;
            return (
              <Link
                key={c.id}
                to="/menu"
                search={{ category: c.id }}
                resetScroll={false}
                aria-current={on ? "true" : undefined}
                className={cn(chip, on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary")}
              >
                {c.name}
              </Link>
            );
          })}
        </div>
      </nav>

      <section className="mx-auto max-w-5xl px-5 py-20 md:px-10 md:py-28">
        <div className="space-y-20">
          {shown.map((c) => (
            <Reveal key={c.id}>
              <article aria-labelledby={`cat-${c.id}`} className="grid gap-8 md:grid-cols-12">
                <header className="md:col-span-4">
                  <p className="eyebrow text-gold-deep">
                    {String(menuCategories.indexOf(c) + 1).padStart(2, "0")}
                  </p>
                  <h2 id={`cat-${c.id}`} className="mt-3 text-4xl text-primary md:text-5xl">
                    {c.name}
                  </h2>
                </header>
                <div className="border-t border-border pt-6 md:col-span-8">
                  {c.items.length > 0 ? (
                    <ul className="space-y-6">
                      {c.items.map((item) => (
                        <li key={item.name}>
                          <div className="flex items-baseline gap-4">
                            <h3 className="font-display text-2xl text-foreground">{item.name}</h3>
                            {item.featured && <span className="eyebrow text-[0.58rem] text-gold-deep">Popular</span>}
                            <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-input" />
                            <span className="shrink-0 font-display text-2xl text-primary">{item.price}</span>
                          </div>
                          {item.description && <p className="mt-1 text-muted-foreground">{item.description}</p>}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-sm text-lg text-muted-foreground">
                        This section is being added here. Message us for today's {c.name.toLowerCase()} and prices.
                      </p>
                      <a
                        href={whatsappLink(`Hello Udan View Café! Could you send me your ${c.name} menu and prices?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(cta.outline, "shrink-0 px-5 py-3")}
                      >
                        <WhatsAppIcon className="size-4" /> Ask us
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="font-display text-4xl text-primary md:text-5xl">Save a table with a view.</p>
          <a
            href={whatsappLink("Hello Udan View Café! I would like to reserve a table.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cta.solid}
          >
            <WhatsAppIcon className="size-4" /> Reserve on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
