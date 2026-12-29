import { HighlightName } from '@/components/highlight-name'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  HeartHandshake,
  BriefcaseBusiness,
  Store,
  House,
  UsersRound,
  Orbit,
  ScrollText,
  Hand,
  Fingerprint,
  Baby,
  Sun,
  Flame,
  ChevronRight,
  ShieldAlert,
  Car,
  Building2,
} from 'lucide-react'
import { pages, ui } from '@/content/ui'
import { siteRoot, enquiry, business, pair as p } from '@/lib/business'
import { services, featuredSlugs } from '@/content/services'
import { Portrait } from './portrait'
import { spiritual, sacredTitle, sacredOfferings } from '@/content/home'
import { SpiritualGallery } from './consultations'
import './home.css'

import { WA, Halo, VedicInvocation } from './brand'
import { About, ServiceImage, Faq, Process, SectionTitle, type Props } from './common'
import { Reveal } from './motion'
import { VideoPlayer } from './video-player'
import { DailyPanchangam } from './interactive'
import { Signs } from './signs'
const focusAreas = [
  ['relationships', p('Love & Marriage', 'ప్రేమ, వివాహం'), HeartHandshake],
  ['career', p('Job & Career', 'ఉద్యోగం'), BriefcaseBusiness],
  ['business', p('Business', 'వ్యాపారం'), Store],
  ['vastu', p('Home & Vastu', 'ఇల్లు, వాస్తు'), House],
  ['family', p('Family Harmony', 'కుటుంబ శాంతి'), UsersRound],
  ['graha-dosha', p('Graha Dosha Nivarana', 'గ్రహ దోష నివారణ'), Orbit],
  ['black-magic', p('Black Magic & Evil Eye', 'బ్లాక్ మ్యాజిక్, దిష్టి భయం'), ShieldAlert],
  ['vehicle-accidents', p('Vehicle Accidents', 'వాహన ప్రమాదాలు'), Car],
  ['real-estate', p('Real Estate Problems', 'రియల్ ఎస్టేట్ సమస్యలు'), Building2],
] as const
const icons = [
  ScrollText,
  Hand,
  Fingerprint,
  HeartHandshake,
  Baby,
  BriefcaseBusiness,
  House,
  Sun,
  Flame,
  Orbit,
]
function ConsultationLinks({ l }: Props) {
  return (
    <section className="wrap concernGrid" id="consultations" aria-label={pages.services[l]}>
      {featuredSlugs.map((slug, i) => {
        const Icon = icons[i]
        const service = services.find((s) => s.slug === slug)!
        return (
          <Link key={slug} href={siteRoot(l) + '/services/' + slug}>
            <span className="concernIcon">
              <Icon size={26} strokeWidth={1.6} />
            </span>
            <span>{service.name[l]}</span>
            <ChevronRight size={18} aria-hidden />
          </Link>
        )
      })}
    </section>
  )
}
function ConsultationVideo({ l }: Props) {
  const title =
    l === 'en' ? 'Why do the same problems keep coming back?' : 'కొన్ని సమస్యలు మళ్లీ మళ్లీ ఎందుకు వస్తాయి?'
  return (
    <section className="consultationVideo wrap" aria-labelledby="video-title">
      <div className="videoCopy">
        <h2 id="video-title">{title}</h2>
        <p>
          <HighlightName>
            {l === 'en'
              ? 'In this conversation, Pandith Srikanth Siddhanti explains how he reads a birth chart when families ask about finding work, delays in marriage or starting a family.'
              : 'ఉద్యోగం, వివాహంలో జాప్యం, సంతానం గురించి మీ ప్రశ్నలకు జాతకం ఎలా ఉపయోగపడుతుందో పండిట్ శ్రీకాంత్ సిద్ధాంతి గారి మాటల్లో వినండి.'}
          </HighlightName>
        </p>
        <Link className="btn" href={siteRoot(l) + '/book'}>
          <CalendarDays size={18} aria-hidden />
          {pages.book[l]}
        </Link>
      </div>
      <VideoPlayer l={l} title={title} />
    </section>
  )
}
function OriginalServices({ l }: Props) {
  return (
    <section className="originalServices wrap">
      <SectionTitle>{l === 'en' ? 'Our Astrology Services' : 'మా జ్యోతిష్య సేవలు'}</SectionTitle>
      <div className="readingCards">
        {focusAreas.map(([slug, label, Icon]) => {
          const id = services.findIndex((s) => s.slug === slug)
          const service = services[id]
          return (
            <article className="readingCard" key={slug}>
              <Link href={siteRoot(l) + '/services/' + slug}>
                <div className="readingArt">
                  <ServiceImage s={service} l={l} />
                  <span>
                    <Icon size={22} />
                  </span>
                </div>
                <h3>{label[l]}</h3>
                <p>{service.summary[l]}</p>
                <span className="learnLink">
                  {l === 'en' ? 'Learn More' : 'మరింత తెలుసుకోండి'} <ArrowUpRight size={16} />
                </span>
              </Link>
              <a
                className="readingEnquiry"
                aria-label={ui.enquire[l] + ' · ' + label[l]}
                href={enquiry(l, service.name[l])}
              >
                <WA />
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function SacredOfferings({ l }: Props) {
  return (
    <section className="sacredSection wrap blockpad" aria-label={sacredTitle[l]}>
      <SectionTitle>{sacredTitle[l]}</SectionTitle>
      <div className="sacredGrid">
        {sacredOfferings.map((item) => (
          <article className="sacredCard" key={item.id}>
            <div className="sacredMedia">
              <Image
                src={item.image}
                alt={item.alt[l]}
                fill
                quality={90}
                sizes="(max-width: 760px) 92vw, 560px"
              />
            </div>
            <div className="sacredContent">
              <span className="sacredBadge">{item.badge[l]}</span>
              <h3>{item.title[l]}</h3>
              <p>{item.description[l]}</p>
              <a className="btn" href={enquiry(l, item.title[l])}>
                <WA />
                {ui.enquire[l]}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
export function Home({ l }: Props) {
  return (
    <>
      <section className="hero portraitHero">
        <Image className="land" src="/art/river.webp" alt="" fill sizes="100vw" loading="eager" />
        <div className="heroInner wrap">
          <div className="heroIntro">
            <VedicInvocation l={l} />
            <h1>
              {business.shortName[l]} <em>{business.subtitle[l]}</em>
            </h1>
          </div>
          <figure className="celestial">
            <Halo />
            <div className="goldFrame">
              <Portrait l={l} hero />
            </div>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <i key={n} />
            ))}
            <figcaption>
              <HighlightName l={l} />
              <span>{l === 'en' ? 'Vedic Astrologer · Hyderabad' : 'వేద జ్యోతిష్యులు · హైదరాబాద్'}</span>
            </figcaption>
          </figure>
          <div className="heroCopy">
            <p className="focusIntro">
              {l === 'en' ? (
                <>
                  Our <strong>traditional Vedic astrology</strong> consultations combine{' '}
                  <strong>horoscope reading, palmistry and thumb impression astrology</strong> to
                  offer personal guidance on marriage, career and childbirth. We also provide{' '}
                  <strong>Vastu consultations</strong>.
                </>
              ) : (
                <>
                  మీ జాతకం, అరచేతి రేఖలు, బొటనవేలి ముద్ర ఆధారంగా <strong>సంప్రదాయ వేద జ్యోతిష్య మార్గదర్శనం</strong>{' '}
                  అందిస్తాం. <strong>వివాహం, ఉద్యోగం, సంతానం, వాస్తు</strong> గురించి మీ పరిస్థితికి తగిన సూచనలు ఇస్తాం.
                </>
              )}
            </p>
            <p className="heroPlace">
              {l === 'en'
                ? 'Madeenaguda (Miyapur), Hyderabad, Telangana'
                : 'మదీనాగూడ (మియాపూర్), హైదరాబాద్, తెలంగాణ'}
            </p>
            <div className="actions">
              <Link className="btn" href={siteRoot(l) + '/book'}>
                <CalendarDays size={18} />
                {pages.book[l]}
              </Link>
              <Link className="btn secondary" href={siteRoot(l) + '/services'}>
                {pages.services[l]} <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ConsultationLinks l={l} />
      <ConsultationVideo l={l} />
      <OriginalServices l={l} />
      <section className="meetAstrologer vedicBand">
        <Reveal>
          <About l={l} />
        </Reveal>
      </section>
      <SpiritualGallery
        l={l}
        cards={spiritual.map(({ slug, title, summary, image, alt }) => ({
          slug,
          title: title[l],
          summary: summary[l],
          image,
          alt: alt[l],
        }))}
      />
      <SacredOfferings l={l} />
      <section className="wrap blockpad homeRashi">
        <SectionTitle>{l === 'en' ? 'Explore Your Horoscope' : 'మీ రాశి ఫలాలు చూడండి'}</SectionTitle>
        <Signs l={l} />
      </section>
      <DailyPanchangam l={l} />
      <div className="tint">
        <Process l={l} />
      </div>
      <Faq l={l} />
    </>
  )
}
