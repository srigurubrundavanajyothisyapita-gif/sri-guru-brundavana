'use client'
import { HighlightName } from '@/components/highlight-name'
import { animate } from 'motion/mini'
import { useEffect, useId, useRef, useState } from 'react'
import { Plus, Minus } from 'lucide-react'
export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (
      !node ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
      return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      animate(
        node,
        { transform: ['translateY(12px)', 'translateY(0)'], opacity: [0.78, 1] },
        { duration: 0.55, ease: 'easeOut' },
      )
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref}>{children}</div>
}
export function Accordion({ rows }: { rows: string[][] }) {
  const prefix = useId()
  const [index, set] = useState(-1)
  return (
    <div className="faq">
      {rows.map(([q, a], i) => (
        <section key={q}>
          <h3>
            <button
              type="button"
              aria-controls={prefix + '-answer-' + i}
              aria-expanded={index === i}
              onClick={() => set(index === i ? -1 : i)}
            >
              {q}
              {index === i ? <Minus /> : <Plus />}
            </button>
          </h3>
          <div id={prefix + '-answer-' + i} className="answer" aria-hidden={index !== i}>
            <div className="overflow-hidden">
              <p>
                <HighlightName>{a}</HighlightName>
              </p>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
