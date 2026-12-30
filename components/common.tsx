import { HighlightName } from '@/components/highlight-name'
import Image, { type StaticImageData } from 'next/image'
import reading from '../public/consultations/reading.webp'
import palm from '../public/consultations/palm.webp'
import thumb from '../public/consultations/thumb.webp'
import wedding from '../public/consultations/marriage-compatibility.webp'
import familyPlanning from '../public/consultations/family-planning.webp'
import jobSearch from '../public/consultations/job-search.webp'
import homeVastu from '../public/consultations/home-vastu.webp'
import temple from '../public/images/siddhanti-temple.jpg'
import grahaDosha from '../public/consultations/graha-dosha-nivarana.webp'
import relationship from '../public/consultations/love-marriage.webp'
import finances from '../public/consultations/business-finances.webp'
import blackMagic from '../public/consultations/black-magic.webp'
import vehicleAccidents from '../public/consultations/vehicle-accidents.webp'
import realEstate from '../public/consultations/real-estate.webp'
import Link from 'next/link'
import { AddressBar } from './address-bar'
import { ContactForm } from './contact-form'
import { Portrait } from './portrait'
import { Phone, ArrowRight, CalendarDays, MapPin, MessageCircle, ClipboardList } from 'lucide-react'
import {
  siteRoot,
  type Lang,
  mapSearch,
  phone,
  whatsapp,
  business,
  enquiry,
  pair as p,
} from '@/lib/business'
import { pages, ui, faq } from '@/content/ui'
import type { SpiritualService } from '@/content/home'
import { services, type Service } from '@/content/services'
import { WA, Halo, Divider, ConsultationFee } from './brand'
import { Accordion, Reveal } from './motion'
export type Props = { l: Lang }
const alt = [
  p('A lit brass lamp', 'వెలిగే ఇత్తడి దీపం'),
  p('A traditional Kundali', 'జన్మ చక్రం'),
  p('Wedding garlands', 'పెళ్లి దండలు'),
  p('Two lotus flowers', 'రెండు తామర పువ్వులు'),
  p('A journal and hourglass', 'పుస్తకం, ఇసుక గడియారం'),
  p('Brass scales', 'ఇత్తడి త్రాసు'),
  p('A welcoming doorway', 'తోరణంతో అలంకరించిన ద్వారం'),
  p('Coins in a brass pot', 'ఇత్తడి పాత్రలో నాణేలు'),
  p('Number tiles', 'అంకెలు'),
  p('House model with compass', 'దిక్సూచితో ఇంటి నమూనా'),
  p('Sundial', 'సూర్య గడియారం'),
  p('Model of planetary orbits', 'గ్రహ కక్ష్యల నమూనా'),
  p('Rudraksha beads', 'రుద్రాక్ష మాల'),
  p('Armillary sphere', 'ఖగోళ యంత్రం'),
  p('A manuscript by lamplight', 'దీపం పక్కన గ్రంథం'),
  p('Temple through a carved arch', 'తోరణం నుంచి ఆలయ దర్శనం'),
]
export function Art({ id, l }: { id: number } & Props) {
  return (
    <Image className="art" src={'/art/' + id + '.webp'} alt={alt[id][l]} width={307} height={306} />
  )
}
const photos: Record<string, [StaticImageData, ReturnType<typeof p>]> = {
  'vedic-astrology': [
    reading,
    p(
      'A couple discussing a horoscope with the astrologer',
      'జాతకం గురించి జ్యోతిష్యులతో చర్చిస్తున్న దంపతులు',
    ),
  ],
  palmistry: [palm, p('Palm reading during a consultation', 'హస్త సాముద్రిక పరిశీలన')],
  'thumb-impression': [
    thumb,
    p(
      'An astrologer examining a thumb impression with a couple',
      'దంపతుల సమక్షంలో బొటనవేలి ముద్రను పరిశీలిస్తున్న జ్యోతిష్యులు',
    ),
  ],
  'marriage-compatibility': [wedding, p('A couple at their wedding', 'వివాహ వేడుకలో వధూవరులు')],
  childbirth: [
    familyPlanning,
    p('A couple looking at a baby outfit', 'చిన్నారి దుస్తులు చూస్తున్న దంపతులు'),
  ],
  career: [jobSearch, p('A job seeker working on an application', 'దరఖాస్తు రాస్తున్న ఉద్యోగార్థి')],
  vastu: [
    homeVastu,
    p(
      'A couple reviewing a floor plan with a model house and compass',
      'ఇంటి నమూనా, దిక్సూచి సాయంతో ఇంటి ప్లాన్‌ను పరిశీలిస్తున్న దంపతులు',
    ),
  ],
  'dosha-analysis': [reading, p('A joint horoscope consultation', 'జాతక పరిశీలన')],
  'spiritual-remedies': [temple, p('The astrologer at the temple', 'ఆలయంలో జ్యోతిష్యులు')],
  'graha-dosha': [
    grahaDosha,
    p(
      'A couple praying by the sacred fire during a Navagraha homam',
      'నవగ్రహ హోమంలో హోమగుండం పక్కన ప్రార్థిస్తున్న దంపతులు',
    ),
  ],
  relationships: [relationship, p('A couple after a disagreement', 'మనస్పర్థలతో బాధపడుతున్న జంట')],
  business: [finances, p('A business owner reviewing expenses', 'ఖర్చులు పరిశీలిస్తున్న వ్యాపారి')],
  family: [
    familyPlanning,
    p('A couple considering their family plans', 'కుటుంబం గురించి ఆలోచిస్తున్న దంపతులు'),
  ],
  'black-magic': [
    blackMagic,
    p(
      'A worried couple seated near a lit brass lamp seeking peace and protection',
      'దీపం పక్కన ఆందోళనతో కూర్చుని శాంతిని కోరుతున్న దంపతులు',
    ),
  ],
  'vehicle-accidents': [
    vehicleAccidents,
    p(
      'A man standing beside a garlanded car with a puja lamp for safe travel',
      'వాహన పూజ దీపంతో కారు పక్కన నిలబడి భద్రతను ప్రార్థిస్తున్న వ్యక్తి',
    ),
  ],
  'real-estate': [
    realEstate,
    p(
      'A property developer reviewing land blueprints, model house and compass',
      'భూమి ప్లాన్లు, ఇంటి నమూనా, దిక్సూచిని పరిశీలిస్తున్న రియల్ ఎస్టేట్ వ్యాపారి',
    ),
  ],
}
export function ServiceImage({ s, l, detail = false }: Props & { s: Service; detail?: boolean }) {
  const photo = photos[s.slug]
  if (!photo) return <Art id={services.indexOf(s)} l={l} />
  const [file, alt] = photo
  return (
    <Image
      className="art servicePhoto"
      data-service={s.slug}
      src={file}
      quality={88}
      placeholder="blur"
      alt={alt[l]}
      loading={detail ? 'eager' : 'lazy'}
      sizes={
        detail
          ? '(max-width:760px) 90vw, 490px'
          : '(max-width:600px) 90vw, (max-width:1024px) 45vw, (max-width:1500px) 30vw, 430px'
      }
    />
  )
}
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="sectionTitle">
      <Divider />
      <h2>{children}</h2>
    </div>
  )
}
export function ContactButtons({ l, topic }: { topic?: string } & Props) {
  return (
    <div className="actions">
      <a className="btn" href={topic ? enquiry(l, topic) : whatsapp}>
        <WA />
        {topic ? ui.enquire[l] : ui.via[l]}
      </a>
      <a className="btn secondary" href={phone}>
        <Phone size={18} />
        {ui.call[l]}
      </a>
    </div>
  )
}
export function CTA({ l, home = false }: Props & { home?: boolean }) {
  return (
    <section className="cta">
      <Halo />
      <Halo />
      <div className={home ? 'wrap relative homeContact' : 'wrap relative'}>
        <div>
          <Divider />
          <div className="vedicMantra">
            <span aria-hidden="true">ॐ</span>
            <span>
              {l === 'en'
                ? 'Shubham Bhavatu · ' + business.name[l]
                : 'శుభం భవతు · ' + business.name[l]}
            </span>
          </div>
          <h2>{ui.book[l]}</h2>
          <ConsultationFee l={l} />
          <p className="consultationDetails">
            <HighlightName l={l} />
            <span aria-hidden="true"> · </span>
            <span>{business.type[l]}</span>
          </p>
          <ContactButtons l={l} />
        </div>
        {home && <ContactForm l={l} />}
      </div>
    </section>
  )
}
export function About({ l, full = false }: Props & { full?: boolean }) {
  return (
    <div className="wrap split blockpad">
      <div className="arch vedicFrame">
        <div className="archInner">
          <Portrait l={l} />
          <div className="portraitCaption">
            <span>
              <HighlightName l={l} />
            </span>
          </div>
        </div>
      </div>
      <div className="aboutHighlight">
        <div className="eyebrow">
          {full
            ? p('About the Peetham', 'మా పీఠం గురించి')[l]
            : p('Vedic Astrologer', 'వేద జ్యోతిష్యులు')[l]}
        </div>
        <h2>{full ? business.name[l] : p('Meet Our Astrologer', 'మా జ్యోతిష్యుల పరిచయం')[l]}</h2>
        <div className="aboutLeadBadge">
          <span>
            <HighlightName l={l} />
          </span>
          <span aria-hidden="true">·</span>
          <span>{business.city[l]}</span>
        </div>
        {!full && <h3>{business.name[l]}</h3>}
        <p>
          <HighlightName>{ui.about[l]}</HighlightName>
        </p>
        <p>
          <HighlightName>{ui.approach[l]}</HighlightName>
        </p>
        <p className="purpose">{ui.purpose[l]}</p>
        {full ? (
          <>
            <p>{ui.motto[l]}</p>
            <div className="actions">
              <Link className="btn" href={siteRoot(l) + '/book'}>
                {pages.book[l]}
              </Link>
              <Link className="textlink" href={siteRoot(l) + '/gallery'}>
                {pages.gallery[l]} <ArrowRight size={18} />
              </Link>
            </div>
          </>
        ) : (
          <div className="actions meetActions">
            <Link className="btn" href={siteRoot(l) + '/book'}>
              <CalendarDays size={18} />
              {pages.book[l]}
            </Link>
            <a className="btn secondary" href={enquiry(l, p('Vedic Astrology', 'వేద జ్యోతిష్యం')[l])}>
              <WA />
              {ui.wa[l]}
            </a>
            <Link className="textlink" href={siteRoot(l) + '/about'}>
              {ui.read[l]} <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
export function Cards({ l, list = services }: { list?: Service[] } & Props) {
  const Heading = list === services ? 'h2' : 'h3'
  return (
    <div className="cards">
      {list.map((s) => (
        <article className="card" key={s.slug}>
          <Link href={siteRoot(l) + '/services/' + s.slug}>
            <div className="crop">
              <ServiceImage s={s} l={l} />
            </div>
            <Heading>
              {s.name[l]} <ArrowRight size={18} />
            </Heading>
            <p>{s.summary[l]}</p>
          </Link>
          <a className="textlink" href={enquiry(l, s.name[l])}>
            <WA />
            {ui.enquire[l]}
          </a>
        </article>
      ))}
    </div>
  )
}
export function Faq({ l, s }: Props & { s?: Service }) {
  return (
    <div className="wrap blockpad narrow">
      <SectionTitle>{ui.faq[l]}</SectionTitle>
      <Accordion
        rows={(s ? [[s.question, s.answer], faq[0], faq[4]] : faq).map((r) => r.map((x) => x[l]))}
      />
    </div>
  )
}
export function Process({ l }: Props) {
  return (
    <section className="wrap blockpad">
      <SectionTitle>
        {l === 'en' ? 'Your Consultation, Step by Step' : 'సంప్రదింపు ఎలా జరుగుతుంది?'}
      </SectionTitle>
      <div className="steps">
        {[MessageCircle, ClipboardList, CalendarDays, MapPin].map((Icon, i) => (
          <div key={i}>
            <Icon size={32} />
            <h3>0{i + 1}</h3>
            <p>
              {
                [
                  p('Call us or send a WhatsApp message.', 'ఫోన్ చేయండి లేదా వాట్సాప్‌లో సందేశం పంపండి.'),
                  p('Tell us what you’d like to discuss.', 'మీ సందేహాలు తెలియజేయండి.'),
                  p('Confirm your appointment time.', 'కలిసే సమయం, స్థలం నిర్ధారించుకోండి.'),
                  p('Visit us in Madeenaguda, Miyapur.', 'మదీనాగూడ (మియాపూర్) లోని పీఠానికి రండి.'),
                ][i][l]
              }
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
export function SpiritualPage({ item, l }: Props & { item: SpiritualService }) {
  return (
    <section className="wrap split blockpad spiritualDetail">
      <div className="arch serviceFrame">
        <Image
          className="art servicePhoto"
          src={item.image}
          alt={item.alt[l]}
          fill
          quality={88}
          sizes="(max-width: 760px) 90vw, 470px"
          loading="eager"
        />
      </div>
      <div>
        <h2>{l === 'en' ? 'What we can discuss' : 'సంప్రదింపులో చర్చించే అంశాలు'}</h2>
        <ul className="serviceTopics">
          {item.points.map((point) => (
            <li key={point.en}>{point[l]}</li>
          ))}
        </ul>
        <Link className="btn" href={siteRoot(l) + '/book#' + (item.bookingSlug ?? item.slug)}>
          <CalendarDays size={18} />
          {pages.book[l]}
        </Link>
        <ContactButtons l={l} topic={item.title[l]} />
      </div>
    </section>
  )
}
export function ServicePage({ s, l }: Props & { s: Service }) {
  return (
    <>
      <div className="wrap split blockpad">
        <div className="arch serviceFrame">
          <ServiceImage s={s} l={l} detail />
        </div>
        <div>
          <h2>{l === 'en' ? 'How the consultation works' : 'సంప్రదింపు విధానం'}</h2>
          <p>{s.context[l]}</p>
          <h3>{l === 'en' ? 'What we can discuss' : 'చర్చించగల విషయాలు'}</h3>
          <ul className="serviceTopics">
            {s.topics[l].split('|').map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <Link className="btn" href={siteRoot(l) + '/book#' + s.slug}>
            <CalendarDays size={18} />
            {pages.book[l]}
          </Link>
          <ContactButtons l={l} topic={s.name[l]} />
          <h3>{faq[2][0][l]}</h3>
          <p>
            {!['palmistry', 'thumb-impression', 'vastu', 'spiritual-remedies'].includes(s.slug) &&
              ui.bring[l]}{' '}
            {s.bring[l]}
          </p>
        </div>
      </div>
      <div className="tint">
        <Faq l={l} s={s} />
      </div>
      <div className="wrap blockpad">
        <SectionTitle>{ui.related[l]}</SectionTitle>
        <Cards l={l} list={s.related.map((i) => services[i])} />
      </div>
    </>
  )
}
export function Gallery({ l, photos }: Props & { photos?: { src: string; alt: string }[] }) {
  const defaultPhotos = [
    {
      src: '/images/siddhanti-throne.jpg',
      alt:
        l === 'en'
          ? 'Pandith Srikanth Siddhanti seated on the ceremonial throne'
          : 'పండిట్ శ్రీకాంత్ సిద్ధాంతి గారు',
    },
    {
      src: '/images/siddhanti-temple.jpg',
      alt:
        l === 'en'
          ? 'Pandith Srikanth Siddhanti at the temple sanctum'
          : 'ఆలయంలో పండిట్ శ్రీకాంత్ సిద్ధాంతి గారు',
    },
  ]
  const realPhotos = photos ?? defaultPhotos
  return (
    <div className="wrap blockpad">
      <h2>{business.name[l]}</h2>
      <div className="gallery realGallery">
        {realPhotos.map((a) => (
          <div className="vedicPhotoCard" key={a.src}>
            <Image src={a.src} width={720} height={960} alt={a.alt} />
          </div>
        ))}
      </div>
      <h2 className="mt-12">{l === 'en' ? 'Vedic Art and Architecture' : 'వేద కళలు, వాస్తుశిల్పం'}</h2>
      <p>
        {l === 'en'
          ? 'These illustrations show traditional Vedic objects, sacred geometry, and temple architecture.'
          : 'వేద జ్యోతిష్యానికి సంబంధించిన వస్తువులు, చిహ్నాలు, ఆలయాల చిత్రాలు.'}
      </p>
      <div className="gallery">
        {[0, 14, 2, 15, 12, 3, 10, 6].map((i) => (
          <Reveal key={i}>
            <Art id={i} l={l} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}
export function Testimonials({ entries = [] }: { entries?: { quote: string; by: string }[] }) {
  return entries.length ? (
    <section>
      {entries.map((t) => (
        <blockquote key={t.quote}>
          {t.quote}
          <cite>{t.by}</cite>
        </blockquote>
      ))}
    </section>
  ) : null
}
export function Details({ l }: Props) {
  return (
    <div>
      <h2>{business.name[l]}</h2>
      <p>
        {l === 'en' ? 'Astrologer' : 'జ్యోతిష్యులు'} · <HighlightName l={l} />
      </p>
      <AddressBar l={l} />
      <p className="contactRow">
        <Phone size={19} aria-hidden /> <a href={phone}>{business.phone}</a>
      </p>
      <ContactButtons l={l} />
      <a className="textlink" href={mapSearch}>
        {l === 'en' ? 'View on Google Maps' : 'గూగుల్ మ్యాప్స్‌లో చూడండి'} <ArrowRight size={16} />
      </a>
      <p>
        <HighlightName>{ui.confirm[l]}</HighlightName>
      </p>
    </div>
  )
}
