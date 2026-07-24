import Image from "next/image"

const columns = [
  {
    heading: "Služby",
    links: ["Preverovanie nájomníkov", "Výber nájmu", "Údržba", "Upratovanie", "Kontroly"],
  },
  {
    heading: "Spoločnosť",
    links: ["O nás", "Ako to funguje", "Kariéra", "Recenzie vlastníkov", "Kontakt"],
  },
  {
    heading: "Zdroje",
    links: ["Sprievodca pre vlastníkov", "Kalkulačka nájmu", "Časté otázky", "Blog", "Podpora"],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <Image
                src="/images/rentalma-logo.png"
                alt="Rentalma"
                width={24}
                height={28}
                className="h-7 w-auto object-contain brightness-0 invert"
              />
              <span className="text-lg font-bold tracking-tight">Rentalma</span>
            </a>
            <p className="mt-5 max-w-xs text-pretty text-sm leading-relaxed text-background/70">
              Vlastníte nehnuteľnosť. O všetko ostatné sa postaráme my, nájomníkov, nájom, údržbu
              aj súlad s predpismi.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold">{col.heading}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-background/70 transition-colors hover:text-background"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-background/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-background/60">
            © {new Date().getFullYear()} Rentalma. Všetky práva vyhradené.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-background/60 hover:text-background">
              Ochrana súkromia
            </a>
            <a href="#" className="text-xs text-background/60 hover:text-background">
              Podmienky
            </a>
            <a href="#" className="text-xs text-background/60 hover:text-background">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
