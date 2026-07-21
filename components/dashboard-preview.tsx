import { ArrowUpRight, Wallet, Wrench, TrendingUp, Home } from "lucide-react"

const summary = [
  { label: "Výplata tento mesiac", value: "8 420 €", icon: Wallet },
  { label: "Obsadenosť", value: "100 %", icon: Home },
  { label: "Čistý výnos (od zač. roka)", value: "6,8 %", icon: TrendingUp },
]

const activity = [
  { label: "Nájom prijatý — Hlavná 14", meta: "Pripísané dnes", amount: "+2 850 €" },
  { label: "Nájom prijatý — Javorová 8", meta: "Pripísané dnes", amount: "+3 100 €" },
  { label: "Servis kúrenia — Hlavná 14", meta: "Dokončil preverený partner", amount: "-180 €" },
  { label: "Nájom prijatý — Brezová 22", meta: "Pripísané dnes", amount: "+2 470 €" },
]

const bars = [42, 58, 51, 66, 60, 74, 69, 82, 78, 88, 84, 92]

export function DashboardPreview() {
  return (
    <section id="dashboard" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Prehľad pre vlastníka
          </p>
          <h2 className="text-balance text-4xl font-bold leading-tight text-foreground lg:text-5xl">
            Úplný prehľad, vždy na dosah
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Každá výplata, dokument aj zákazka na jednom pokojnom mieste v reálnom čase — na
            akomkoľvek zariadení.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
          {/* Window bar */}
          <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-5 py-3.5">
            <span className="size-3 rounded-full bg-border" />
            <span className="size-3 rounded-full bg-border" />
            <span className="size-3 rounded-full bg-border" />
            <span className="ml-3 text-xs font-medium text-muted-foreground">
              rentalma.com/owner
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-3 lg:p-8">
            {/* Left: summary + chart */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-3 gap-4">
                {summary.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-border bg-background p-4">
                    <item.icon className="size-4 text-primary" />
                    <div className="mt-3 text-2xl font-bold text-foreground">
                      {item.value}
                    </div>
                    <div className="mt-1 text-xs leading-snug text-muted-foreground">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-border bg-background p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-foreground">Prehľad príjmov</div>
                    <div className="text-xs text-muted-foreground">Posledných 12 mesiacov</div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                    <ArrowUpRight className="size-3" />
                    +14%
                  </span>
                </div>
                <div className="mt-6 flex h-32 items-end gap-1.5" aria-hidden="true">
                  {bars.map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm bg-primary/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: activity */}
            <div className="rounded-2xl border border-border bg-background p-5">
              <div className="text-sm font-semibold text-foreground">Nedávna aktivita</div>
              <ul className="mt-4 flex flex-col gap-4">
                {activity.map((item, i) => (
                  <li key={i} className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        {item.amount.startsWith("+") ? (
                          <Wallet className="size-4" />
                        ) : (
                          <Wrench className="size-4" />
                        )}
                      </span>
                      <div>
                        <div className="text-sm font-medium leading-snug text-foreground">
                          {item.label}
                        </div>
                        <div className="text-xs text-muted-foreground">{item.meta}</div>
                      </div>
                    </div>
                    <span
                      className={
                        item.amount.startsWith("+")
                          ? "text-sm font-semibold text-primary"
                          : "text-sm font-semibold text-muted-foreground"
                      }
                    >
                      {item.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
