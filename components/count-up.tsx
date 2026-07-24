"use client"

import { useEffect, useRef, useState } from "react"

export function CountUp({
  end,
  duration = 1200,
  decimals = 0,
  className,
}: {
  end: number
  duration?: number
  decimals?: number
  className?: string
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let started = false

    const animate = () => {
      if (started) return
      started = true

      const startTime = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const nextValue = eased * end
        setCount(Number(nextValue.toFixed(decimals)))
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick)
        }
      }
      frameRef.current = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) animate()
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" },
    )

    observer.observe(el)

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      animate()
    }

    return () => {
      observer.disconnect()
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [end, duration, decimals])

  const displayValue = decimals > 0 ? count.toFixed(decimals) : String(Math.round(count))

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  )
}
