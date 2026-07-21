import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="bg-background pb-16 pt-28 lg:pb-24 lg:pt-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem]">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80"
              alt="Moderná budova spravovaná spoločnosťou Rentalma"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
              Kompletná správa nehnuteľností bez starostí.
            </h1>
            <h2 className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Vlastníte nehnuteľnosť? Nechajte správu na profesionálov a užívajte si čas s tými, na
              ktorých záleží.
            </h2>

            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
              <Button
                render={<a href="#assessment" />}
                nativeButton={false}
                size="lg"
                variant="accent"
                className="h-14 rounded-full px-8 text-base font-semibold"
              >
                Bezplatné posúdenie nehnuteľnosti
                <span className="ml-3 flex size-9 items-center justify-center rounded-full bg-foreground text-background">
                  <ArrowRight className="size-4" />
                </span>
              </Button>
            </div>

            <div className="mt-12 flex justify-center">
              <div className="flex items-center gap-3">
                <div className="relative size-16 overflow-hidden rounded-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=200&q=80"
                    alt="Interiér nehnuteľnosti"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <a
                  href="#how-it-works"
                  className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Ako to funguje
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
