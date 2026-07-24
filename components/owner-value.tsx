import Image from "next/image"
import { Check } from "lucide-react"

const benefits = [
  {
    title: "Garantujeme kvalitný stav vášho bytu",
    description: "Pravidelná údržba a kontrola zabezpečia, že vaša nehnuteľnosť zostane v top stave.",
  },
  {
    title: "Zbavte sa rizík a starostí",
    description: "Od zmlúv až po reklamácie, všetko riešime za vás, aby ste sa mohli sústrediť na to podstatné.",
  },
  {
    title: "Neplatičov môžete pustiť z hlavy",
    description: "Preverujeme nájomníkov a garantujeme výplaty, takže sa nemusíte obávať oneskorení.",
  },
  {
    title: "Garantované výplaty načas",
    description: "Nájom je pripísaný v pevný deň každý mesiac, žiadne naháňanie, žiadne prekvapenia.",
  },
]

export function OwnerValue() {
  return (
    <section id="owners" className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative order-last aspect-[4/5] overflow-hidden rounded-[2.5rem] lg:order-first">
          <Image
            src="/images/brown-concrete-building.jpg"
            alt="Brown concrete building"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Prečo si vlastníci vyberajú Rentalma
          </p>
          <h2 className="text-balance text-4xl font-bold leading-tight text-foreground lg:text-5xl">
            Váš čas späť. Váš príjem chránený.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Vlastniť nájom by malo byť bez námahy. Preberáme prevádzku, ľudí aj papierovačky, takže
            vaša nehnuteľnosť ticho zarába, kým si užívate život.
          </p>

          <ul className="mt-9 flex flex-col gap-6">
            {benefits.map((benefit) => (
              <li key={benefit.title} className="flex gap-4">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="size-3.5" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
