'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { siteRoot, type Lang, business, localized } from '@/lib/business'
import type { Week } from '@/lib/panchangam'
import { labels } from '@/content/calendar'

type Props = { l: Lang }

function useWeek(l: Lang, initial?: Week) {
  const [week, setWeek] = useState<Week | undefined>(initial)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const request = new AbortController()
    let timer: ReturnType<typeof setTimeout>
    let expires = Infinity
    function refresh() {
      if (Date.now() < expires) return
      setWeek(undefined)
      setAttempt((n) => n + 1)
    }
    async function load() {
      try {
        const started = Date.now()
        const response = await fetch('/api/panchangam?lang=' + l, {
          signal: request.signal,
          cache: 'no-store',
        })
        if (!response.ok) throw Error('Calendar unavailable')
        const data: Week = await response.json()
        if (request.signal.aborted) return
        expires = started + data.refreshAfter
        if (expires <= Date.now()) {
          refresh()
          return
        }
        setWeek(data)
        timer = setTimeout(refresh, expires - Date.now() + 50)
      } catch {
        if (!request.signal.aborted) setError(true)
      }
    }
    void load()
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      request.abort()
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [attempt, l])
  return {
    week,
    error,
    retry: () => {
      setError(false)
      setAttempt((n) => n + 1)
    },
  }
}
function WeekStatus({ error, retry, l }: Props & { error: boolean; retry: () => void }) {
  return error ? (
    <p role="alert">
      {l === 'en' ? 'We couldn’t load the Panchangam.' : 'పంచాంగం తెరుచుకోలేదు.'}{' '}
      <button type="button" className="textlink" onClick={retry}>
        {l === 'en' ? 'Try again' : 'మళ్లీ ప్రయత్నించండి'}
      </button>
    </p>
  ) : (
    <p role="status">{l === 'en' ? 'Loading the Panchangam…' : 'పంచాంగం తెరుచుకుంటోంది…'}</p>
  )
}
function Values({ rows }: { rows: string[][] }) {
  return (
    <dl className="values" aria-live="polite">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}
export function DailyPanchangam({ l }: Props) {
  const { week, error, retry } = useWeek(l)
  if (!week)
    return (
      <div className="wrap daily">
        <WeekStatus l={l} error={error} retry={retry} />
      </div>
    )
  const { date: day, values } = week.days[0]
  return (
    <section className="wrap daily">
      <div>
        <h2>{l === 'en' ? 'Today’s Panchangam' : 'నేటి పంచాంగం'}</h2>
        <small>
          {business.city[l]} · {localized(day, l)}
        </small>
      </div>
      {values.length > 0 && (
        <dl>
          {[0, 1, 4, 5].map((i) => (
            <div key={i}>
              <dt>{labels[i][l]}</dt>
              <dd>{values[i]}</dd>
            </div>
          ))}
        </dl>
      )}
      <Link className="textlink" href={siteRoot(l) + '/panchangam'}>
        {l === 'en' ? 'View 7-Day Panchangam' : 'ఏడు రోజుల పంచాంగం'} →
      </Link>
    </section>
  )
}

export function Calendar({ l, initial }: Props & { initial: Week }) {
  const { week, error, retry } = useWeek(l, initial)
  const [selected, select] = useState('')
  if (!week)
    return (
      <section className="paper">
        <WeekStatus l={l} error={error} retry={retry} />
      </section>
    )
  const day = week.days.find((d) => d.date === selected) ?? week.days[0]
  const rows = day.values.map((value, i) => [labels[i][l], value])
  if (day.festival) rows.push([labels[9][l], day.festival])
  if (day.muhurtham) rows.push([labels[10][l], day.muhurtham])
  return (
    <section className="paper">
      <h2>{business.city[l]}</h2>
      <div
        className="calendarNav"
        role="group"
        aria-label={l === 'en' ? 'Choose a date' : 'తేదీ ఎంచుకోండి'}
      >
        {week.days.map(({ date }, i) => {
          const d = new Date(date + 'T12:00:00Z')
          return (
            <button
              key={date}
              type="button"
              aria-pressed={date === day.date}
              onClick={() => select(date)}
            >
              <span>
                {i === 0
                  ? l === 'en'
                    ? 'Today'
                    : 'నేడు'
                  : d.toLocaleDateString(l + '-IN', { timeZone: 'UTC', weekday: 'short' })}
              </span>
              <time dateTime={date}>
                {d.toLocaleDateString(l + '-IN', {
                  timeZone: 'UTC',
                  month: 'short',
                  day: 'numeric',
                })}
                <span className="sr-only"> {date.slice(0, 4)}</span>
              </time>
            </button>
          )
        })}
      </div>
      <h3 aria-live="polite">{localized(day.date, l)}</h3>
      {day.values.length ? (
        <Values rows={rows} />
      ) : (
        <p role="alert">
          {l === 'en' ? 'Details are unavailable for this date.' : 'ఈ తేదీ వివరాలు అందుబాటులో లేవు.'}
        </p>
      )}
      {day.source && <p>{day.source}</p>}
      <small>
        {l === 'en'
          ? 'Calculated for sunrise in Hyderabad using the Lahiri ayanamsa. Traditions may vary.'
          : 'హైదరాబాద్‌లో సూర్యోదయ సమయానికి లాహిరి అయనాంశంతో లెక్కించిన వివరాలు. సంప్రదాయాన్ని బట్టి తేడాలు ఉండవచ్చు.'}
      </small>
      <div>
        <Link className="textlink" href={siteRoot(l) + '/services/muhurtham'}>
          {l === 'en' ? 'Muhurtham Consultation' : 'ముహూర్త సంప్రదింపు'} →
        </Link>
      </div>
    </section>
  )
}
