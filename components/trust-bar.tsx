import { CountUp } from "@/components/count-up"

const stats = [
  { end: 98.7, suffix: " %", label: "Výplaty vlastníkom načas", decimals: 1 },
  { end: 18, suffix: " dní", label: "Priemerný čas na obsadenie", decimals: 0 },
]

export function TrustBar() {
  return (
    <section className="bg-charcoal text-background">
      <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <dl className="grid grid-cols-1 gap-y-12 text-center md:grid-cols-3 md:gap-x-12">
          <div className="flex flex-col items-center gap-2">
            <dt className="text-4xl font-bold tracking-tight lg:text-5xl">
              <span className="text-background">
                <CountUp end={20} />
              </span>
              <span className="text-accent">+</span>
            </dt>
            <dd className="text-sm leading-relaxed text-background/70">Nehnuteľností v správe</dd>
          </div>

          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center gap-2 ${index === 0 ? "md:border-x md:border-background/15 md:px-8" : ""}`}
            >
              <dt className="text-4xl font-bold tracking-tight lg:text-5xl">
                <span className="text-background">
                  <CountUp end={stat.end} decimals={stat.decimals} />
                </span>
                <span className="text-accent">{stat.suffix}</span>
              </dt>
              <dd className="text-sm leading-relaxed text-background/70">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
