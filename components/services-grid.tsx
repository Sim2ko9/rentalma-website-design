import { ArrowRight } from "lucide-react"

const featured = [
  {
    title: "Čo robíme",
    description:
      "Kompletná správa od hľadania nájomníkov po mesačné výplaty — všetko na jednom mieste.",
    variant: "dark" as const,
  },
  {
    title: "Náš prínos",
    description:
      "Maximalizujeme váš príjem a chránime hodnotu nehnuteľnosti bez vašej dennej angažovanosti.",
    variant: "accent" as const,
  },
  {
    title: "Naše hodnoty",
    description:
      "Transparentnosť, spoľahlivosť a profesionálny prístup ku každej nehnuteľnosti.",
    variant: "light" as const,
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
              className={`relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[2rem] p-8 ${
                card.variant === "dark"
                  ? "bg-charcoal text-background"
                  : card.variant === "accent"
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-foreground"
              }`}
            >
              <div className="relative z-10">
                <h3 className="text-2xl font-bold">{card.title}</h3>
                <p
                  className={`mt-4 max-w-xs text-pretty leading-relaxed ${
                    card.variant === "light" ? "text-muted-foreground" : "opacity-80"
                  }`}
                >
                  {card.description}
                </p>
              </div>
              <a
                href="#assessment"
                className={`relative z-10 ml-auto flex size-12 items-center justify-center rounded-full transition-transform hover:scale-105 ${
                  card.variant === "accent"
                    ? "bg-background text-foreground"
                    : "bg-accent text-accent-foreground"
                }`}
                aria-label={`Viac o: ${card.title}`}
              >
                <ArrowRight className="size-5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
