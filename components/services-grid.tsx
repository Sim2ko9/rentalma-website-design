import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const featured = [
  {
    number: "01.",
    title: "Čo robíme",
    description:
      "Kompletná správa od hľadania nájomníkov po mesačné výplaty, všetko na jednom mieste.",
    linkLabel: "Naše služby",
    href: "#services",
    variant: "dark" as const,
  },
  {
    number: "02.",
    title: "Náš prínos",
    description:
      "Maximalizujeme váš príjem a chránime hodnotu nehnuteľnosti bez vašej dennej angažovanosti.",
    href: "#owners",
    variant: "accent" as const,
  },
  {
    number: "03.",
    title: "Naše hodnoty",
    description:
      "Transparentnosť, spoľahlivosť a profesionálny prístup ku každej nehnuteľnosti.",
    linkLabel: "Spokojní klienti",
    href: "#how-it-works",
    variant: "image" as const,
    image: "/images/house-model-keys.png",
  },
]

export function ServicesGrid() {
  return (
    <section id="services" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="mx-auto max-w-3xl text-balance text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Komplexná správa nehnuteľností na najvyššej úrovni
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featured.map((card) => (
            <article
              key={card.title}
              className={`relative flex min-h-[26rem] flex-col overflow-hidden rounded-[2rem] p-8 ${
                card.variant === "dark"
                  ? "bg-charcoal text-background"
                  : card.variant === "accent"
                    ? "bg-accent text-accent-foreground"
                    : "text-background"
              }`}
            >
              {card.variant === "image" && card.image && (
                <>
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-charcoal/80" aria-hidden="true" />
                </>
              )}

              <div className="relative z-10 flex flex-1 flex-col">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium opacity-70">{card.number}</span>
                  <span className="h-px flex-1 bg-current opacity-20" />
                </div>

                <div className="mt-8 flex flex-1 flex-col">
                  <h3 className="text-3xl font-bold leading-tight">{card.title}</h3>
                  <p
                    className={`mt-4 max-w-xs text-pretty leading-relaxed ${
                      card.variant === "dark" || card.variant === "image"
                        ? "text-background/80"
                        : "text-accent-foreground/80"
                    }`}
                  >
                    {card.description}
                  </p>
                </div>

                <div className="mt-10 flex items-end justify-between gap-4">
                  {card.linkLabel ? (
                    <a
                      href={card.href}
                      className="text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                    >
                      {card.linkLabel}
                    </a>
                  ) : (
                    <span />
                  )}
                  <a
                    href={card.href}
                    className={`flex size-12 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105 ${
                      card.variant === "accent"
                        ? "bg-background text-foreground"
                        : "bg-accent text-accent-foreground"
                    }`}
                    aria-label={`Viac o: ${card.title}`}
                  >
                    <ArrowUpRight className="size-5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
