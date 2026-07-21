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
  const [count, setCount] = useState(1)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return
        started.current = true

        const startTime = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1)
          const nextValue = Math.max(1, progress * end)
          setCount(Number(nextValue.toFixed(decimals)))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration, decimals])

  const displayValue = decimals > 0 ? count.toFixed(decimals) : String(Math.round(count))

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  )
}
