'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { siteRoot, type Lang } from '@/lib/business'
import { spiritualTitle } from '@/content/home'

type Card = { slug: string; title: string; summary: string; image: string; alt: string }
export function SpiritualGallery({ l, cards }: { l: Lang; cards: Card[] }) {
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const rail = useRef<HTMLDivElement>(null)
  const resumeAfter = useRef(0)
  const touching = useRef(false)
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPaused(reduced.matches)
    update()
    reduced.addEventListener('change', update)
    return () => reduced.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const track = rail.current!
    if (paused || hover || focus) return
    let id = 0,
      last = 0,
      offset = track.scrollLeft
    function step(now: number) {
      const width = track.scrollWidth / 2
      if (!touching.current && now > resumeAfter.current && !document.hidden) {
        if (Math.abs(track.scrollLeft - offset) > 1) offset = track.scrollLeft
        offset = (offset + Math.min(now - last, 48) * 0.028) % width
        track.scrollLeft = offset
      } else offset = track.scrollLeft
      last = now
      id = requestAnimationFrame(step)
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id)
      if (entry.isIntersecting) id = requestAnimationFrame(step)
    })
    observer.observe(track)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(id)
    }
  }, [paused, hover, focus])
  function move(direction: number) {
    const track = rail.current!
    const width = track.scrollWidth / 2
    const step = width / cards.length
    const target = track.scrollLeft + direction * step
    if (target < 0) track.scrollLeft += width
    if (target >= track.scrollWidth - track.clientWidth) track.scrollLeft -= width
    track.scrollBy({
      left: direction * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
    resumeAfter.current = performance.now() + 1800
  }
  return (
    <section id="spiritual" className="spiritualBand" aria-labelledby="spiritual-title">
      <div className="wrap">
        <div className="spiritualHead">
          <h2 id="spiritual-title">{spiritualTitle[l]}</h2>
          <div className="railTools">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={l === 'en' ? 'Previous image' : 'మునుపటి చిత్రం'}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={
                l === 'te'
                  ? paused
                    ? 'కొనసాగించండి'
                    : 'ఆపండి'
                  : paused
                    ? 'Resume scrolling'
                    : 'Pause scrolling'
              }
            >
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label={l === 'en' ? 'Next image' : 'తదుపరి చిత్రం'}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <div
          ref={rail}
          className="spiritualRail"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setHover(true)
          }}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setFocus(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false)
          }}
          onTouchStart={() => {
            touching.current = true
          }}
          onTouchEnd={() => {
            touching.current = false
            resumeAfter.current = performance.now() + 2300
          }}
          onTouchCancel={() => {
            touching.current = false
          }}
          onWheel={() => {
            resumeAfter.current = performance.now() + 1800
          }}
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="spiritualSet" aria-hidden={copy === 1 || undefined}>
              {cards.map((item) => (
                <Link
                  key={item.slug}
                  href={siteRoot(l) + '/spiritual/' + item.slug}
                  prefetch={false}
                  tabIndex={copy ? -1 : 0}
                >
                  <span className="spiritualImage">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      quality={88}
                      fill
                      sizes="(max-width: 550px) 70vw, 300px"
                    />
                  </span>
                  <span className="spiritualBody">
                    <span className="spiritualTitle">
                      {item.title}
                      <ArrowUpRight size={18} />
                    </span>
                    <span className="spiritualDesc">{item.summary}</span>
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
