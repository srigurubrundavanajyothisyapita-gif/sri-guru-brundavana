'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  signs,
  elements,
  qualities,
  profiles,
  reflections,
  weekly,
  monthly,
  periods,
  practice,
  yearlyHoroscopes,
} from '@/content/signs'
import { siteRoot, business, type Lang } from '@/lib/business'
import Image from 'next/image'
const symbol = (i: number) => (
  <Image
    className="symbol"
    alt=""
    width={170}
    height={170}
    unoptimized
    src={'/art/sign-' + i + '.webp'}
  />
)
export function Signs({ l, full = false }: { l: Lang; full?: boolean }) {
  const [sign, select] = useState(0),
    [period, set] = useState(0)
  useEffect(() => {
    if (!full) return
    function read() {
      const id = signs.findIndex((s) => s.en.toLowerCase() === location.hash.slice(1))
      if (id >= 0) select(id)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [full])

  const year = yearlyHoroscopes[sign]
  const colorLabel = l === 'en' ? 'Suitable Color' : 'అనుకూల రంగు'
  const suitableLabel = l === 'en' ? 'Suitable Things' : 'అనుకూల అంశాలు'
  const dayLabel = l === 'en' ? 'Favorable Day' : 'శుభ దినం'
  const numbersLabel = l === 'en' ? 'Lucky Numbers' : 'అదృష్ట సంఖ్యలు'

  return (
    <>
      <div className="signs">
        {signs.map((name, i) => {
          const hash = '#' + name.en.toLowerCase()
          return full ? (
            <button
              aria-pressed={i === sign}
              key={i}
              onClick={() => {
                select(i)
                history.replaceState(null, '', hash)
                document.getElementById('reading')?.scrollIntoView({ block: 'nearest' })
              }}
            >
              {symbol(i)}
              <span>{name[l]}</span>
            </button>
          ) : (
            <Link key={i} href={siteRoot(l) + '/horoscope' + hash}>
              {symbol(i)}
              {name[l]}
            </Link>
          )
        })}
      </div>
      {full && (
        <section id="reading" className="paper mt-8" aria-live="polite">
          <div className="readingHeader">
            {symbol(sign)}
            <div>
              <h2>{signs[sign][l]}</h2>
              <div className="eyebrow">
                {elements[sign % 4][l]} · {qualities[sign % 3][l]} · {year.theme[l]}
              </div>
            </div>
          </div>
          <p>{profiles[sign][l]}</p>
          <div className="yearPredictionBox">
            <h3>
              {l === 'en' ? 'This Year’s Horoscope Prediction' : 'ఈ ఏడాది రాశి ఫలాలు'}
            </h3>
            <p>{year.outlook[l]}</p>
            <dl className="yearDetails">
              <div>
                <dt>{colorLabel}</dt>
                <dd>
                  <span
                    className="colorDot"
                    style={{ backgroundColor: year.colorHex }}
                    aria-hidden="true"
                  />
                  {year.color[l]}
                </dd>
              </div>
              <div>
                <dt>{suitableLabel}</dt>
                <dd>{year.suitable[l]}</dd>
              </div>
              <div>
                <dt>{dayLabel}</dt>
                <dd>{year.day[l]}</dd>
              </div>
              <div>
                <dt>{numbersLabel}</dt>
                <dd>{year.numbers}</dd>
              </div>
            </dl>
          </div>
          <div className="pills">
            {periods.map((a, i) => (
              <button key={i} aria-pressed={period === i} onClick={() => set(i)}>
                {a[l]}
              </button>
            ))}
          </div>
          <h3>{[reflections, weekly, monthly][period][sign][l]}</h3>
          <p>{practice[period][l]}</p>
          <small>
            {l === 'en'
              ? 'These predictions and reflections are for general spiritual guidance. Prepared by '
              : 'ఈ రాశి ఫలాలు మరియు సూచనలు సాధారణ ఆధ్యాత్మిక మార్గదర్శనం కోసం. ప్రచురణ · '}
            {business.name[l]}
          </small>
        </section>
      )}
    </>
  )
}
