"use client"

import { useState } from "react"
import Image from "next/image"
import { Menu, Phone, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Služby", href: "#services" },
  { label: "Ako to funguje", href: "#how-it-works" },
  { label: "Pre vlastníkov", href: "#owners" },
  { label: "Kontakt", href: "#assessment" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 lg:px-8"
      >
        <a href="#" className="flex items-center gap-2.5">
          <Image
            src="/images/rentalma-logo.png"
            alt="Rentalma"
            width={24}
            height={28}
            className="h-7 w-auto object-contain"
            priority
          />
          <span className="text-lg font-bold tracking-tight text-foreground">Rentalma</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href="tel:+421949091783"
            className="flex items-center gap-2 text-sm font-medium text-foreground"
          >
            <Phone className="size-4" />
            +421 949 091 783
          </a>
          <Button
            render={<a href="#assessment" />}
            nativeButton={false}
            variant="accent"
            className="rounded-full px-5 font-semibold"
          >
            Kontaktujte nás
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="mx-4 mb-4 rounded-2xl border border-border bg-card p-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+421949091783"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
            >
              <Phone className="size-4" />
              +421 949 091 783
            </a>
            <Button
              render={<a href="#assessment" onClick={() => setOpen(false)} />}
              nativeButton={false}
              variant="accent"
              className="mt-2 w-full rounded-full font-semibold"
            >
              Kontaktujte nás
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
