"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const inputClasses =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"

export function AssessmentCta() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="assessment" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-border bg-secondary">
          <div className="grid grid-cols-1 gap-10 p-8 lg:grid-cols-2 lg:gap-12 lg:p-14">
            <div>
              <h2 className="text-balance text-4xl font-bold leading-tight text-foreground lg:text-5xl">
                Získajte bezplatné posúdenie nehnuteľnosti
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
                Povedzte nám o vašej nehnuteľnosti a pošleme vám individuálny odhad nájmu a plán
                správy — zadarmo a bez záväzkov.
              </p>
              <ul className="mt-8 flex flex-col gap-3">
                {[
                  "Individuálny odhad nájmu",
                  "Jasná cena správy so všetkým v cene",
                  "Odpoveď do jedného pracovného dňa",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="flex size-5 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Check className="size-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 lg:p-8">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="size-6" />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-foreground">
                    Ďakujeme.
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    Vaša žiadosť o posúdenie je prijatá. Špecialista Rentalma sa vám ozve do jedného
                    pracovného dňa.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-medium text-foreground">
                        Meno a priezvisko
                      </label>
                      <input id="name" name="name" required placeholder="Ján Novák" className={inputClasses} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-xs font-medium text-foreground">
                        Telefón
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+421 900 123 456"
                        className={inputClasses}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-medium text-foreground">
                      E-mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="jan@email.sk"
                      className={inputClasses}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="address" className="text-xs font-medium text-foreground">
                      Adresa nehnuteľnosti
                    </label>
                    <input
                      id="address"
                      name="address"
                      required
                      placeholder="Hlavná 123, Bratislava"
                      className={inputClasses}
                    />
                  </div>
                  <Button type="submit" size="lg" variant="accent" className="mt-2 w-full rounded-full text-base font-semibold">
                    Chcem bezplatné posúdenie
                    <ArrowRight className="ml-1 size-4" />
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    Bez záväzkov. Vaše údaje nikdy nezdieľame.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
