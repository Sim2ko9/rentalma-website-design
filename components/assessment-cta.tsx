"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight, Calendar, Check, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

const inputClasses =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"

export function AssessmentCta() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@rentalma.sk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          _subject: "Nová žiadosť o bezplatné posúdenie nehnuteľnosti",
          _template: "table",
        }),
      })

      if (!response.ok) throw new Error("Nepodarilo sa odoslať formulár.")

      setSubmitted(true)
      form.reset()
    } catch {
      setError("Formulár sa nepodarilo odoslať. Skúste nás prosím kontaktovať telefonicky.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="assessment" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-border bg-secondary">
          <div className="grid grid-cols-1 gap-10 p-8 lg:grid-cols-2 lg:gap-12 lg:p-14">
            <div>
              <h2 className="text-balance text-4xl font-bold leading-tight text-foreground lg:text-5xl">
                Získajte bezplatný plán správy nehnuteľnosti
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
                Môžete nám zavolať, napísať alebo vyplniť formulár. Pripravíme vám bezplatnú
                ponuku správy nehnuteľnosti na mieru, zadarmo a bez záväzkov.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <a
                  href="tel:+421949091783"
                  className="inline-flex items-center gap-2 text-base font-semibold text-foreground transition-opacity hover:opacity-80"
                >
                  <Phone className="size-5 text-accent" />
                  +421 949 091 783
                </a>
                <a
                  href="https://calendly.com/kostka-smn/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-semibold text-foreground transition-opacity hover:opacity-80"
                >
                  <Calendar className="size-5 text-accent" />
                  Rezervovať stretnutie
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 lg:p-8">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="size-6" />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-foreground">Ďakujeme.</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    Vaša správa bola odoslaná. Špecialista Rentalma sa vám ozve do jedného
                    pracovného dňa s bezplatnou ponukou správy.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-medium text-foreground">
                      Meno a priezvisko
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      placeholder="Ján Novák"
                      className={inputClasses}
                    />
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
                    <label htmlFor="phone" className="text-xs font-medium text-foreground">
                      Telefón <span className="text-muted-foreground">(nepovinné)</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+421 900 123 456"
                      className={inputClasses}
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    variant="accent"
                    disabled={submitting}
                    className="mt-2 w-full rounded-full text-base font-semibold"
                  >
                    {submitting ? "Odosielam..." : "Chcem bezplatnú ponuku"}
                    <ArrowRight className="ml-1 size-4" />
                  </Button>
                  {error && <p className="text-center text-xs text-destructive">{error}</p>}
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
