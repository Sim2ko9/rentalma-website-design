const steps = [
  {
    number: "01",
    title: "Úvod a posúdenie",
    description:
      "Posúdime vašu nehnuteľnosť, navrhneme stratégiu na maximalizáciu nájmu a spustíme vás v priebehu dní.",
  },
  {
    number: "02",
    title: "Nájdeme a preveríme nájomníkov",
    description:
      "Profesionálne inzeráty, obhliadky a dôkladné previerky zabezpečia tých správnych dlhodobých nájomníkov.",
  },
  {
    number: "03",
    title: "Staráme sa o každodennú prevádzku",
    description:
      "Nájom, údržbu, upratovanie, kontroly aj podporu nájomníkov rieši náš tím za vás.",
  },
  {
    number: "04",
    title: "Dostanete zaplatené, automaticky",
    description:
      "Nájom pristane na vašom účte rovnaký deň každý mesiac, spolu s kompletným výkazom.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Ako to funguje
          </p>
          <h2 className="text-balance text-4xl font-bold leading-tight text-foreground lg:text-5xl">
            Od kľúčov k príjmu v štyroch krokoch
          </h2>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.number}
              className="relative flex flex-col rounded-2xl border border-border bg-card p-7"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-xl font-bold text-accent-foreground">
                {step.number}
              </span>
              <h3 className="mt-5 text-xl font-medium text-foreground">{step.title}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
