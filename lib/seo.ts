import type { Metadata } from 'next'
import { spiritual, spiritualTitle } from '@/content/home'
import { services } from '@/content/services'
import { pages, titles, routes, ui, faq, type Route } from '@/content/ui'
import { business, siteRoot, pair as p, type Lang, mapSearch, phone, locales } from './business'

export const base = 'https://srigurubrundavanaastrology.com'
export const languages = (path: string) => ({
  'en-IN': url(path, 'en'),
  'te-IN': url(path, 'te'),
  'x-default': url(path, 'en'),
})
export const paths = [
  ...routes,
  ...services.map((s) => 'services/' + s.slug),
  ...spiritual.map((s) => 'spiritual/' + s.slug),
]
export const url = (path: string, l: Lang) => base + siteRoot(l) + (path ? '/' + path : '')
const summaries = {
  ...pages,
  '': ui.intro,
  about: ui.about,
  services: p(
    'Explore in-person Vedic astrology, Kundali matching and Vastu consultations in Hyderabad. Choose a topic to learn what to bring.',
    'జాతకం, వివాహ పొంతన, వాస్తు తదితర సేవల గురించి తెలుసుకోండి. సంప్రదింపుకు అవసరమైన వివరాలు చూడండి.',
  ),
  horoscope: p(
    'Select your zodiac sign to explore its traditional qualities and find a question to reflect on today, this week or this month.',
    'మీ రాశిని ఎంచుకొని దాని లక్షణాలు, రోజు, వారం, నెల కోసం ఆలోచించదగిన ప్రశ్నలు చూడండి.',
  ),
  panchangam: p(
    'Choose a day to see sunrise, sunset, Tithi and Nakshatra for Hyderabad. The calendar covers today and the next six days.',
    'ఈ రోజు నుంచి ఏడు రోజుల హైదరాబాద్ పంచాంగం చూడండి. తిథి, నక్షత్రం, సూర్యోదయం, సూర్యాస్తమయం తెలుసుకోండి.',
  ),
  gallery: p(
    'View photographs of Pandith Srikanth Siddhanti at the temple and on the ceremonial throne at the Jyothishya Peetham in Hyderabad.',
    'హైదరాబాద్‌లోని జ్యోతిష్య పీఠంలో సింహాసనంపై, ఆలయంలో పండిట్ శ్రీకాంత్ సిద్ధాంతి గారి చిత్రాలు చూడండి.',
  ),
  book: p(
    'Choose a service, date and preferred language for your in-person appointment in Madeenaguda, Miyapur. Confirm availability on WhatsApp.',
    'మదీనాగూడ (మియాపూర్)లో ప్రత్యక్ష సంప్రదింపుకు సేవ, తేదీ, భాష ఎంచుకొని వాట్సాప్‌లో సమయం నిర్ధారించుకోండి.',
  ),
  contact: p(
    'Call or message Pandith Srikanth Siddhanti on WhatsApp to ask a question or arrange a visit.',
    'పండిట్ శ్రీకాంత్ సిద్ధాంతి గారిని ఫోన్ లేదా వాట్సాప్ ద్వారా సంప్రదించండి.',
  ),
  privacy: p(
    'Learn how this site handles appointment details, WhatsApp enquiries and Google Maps when you arrange a consultation.',
    'సంప్రదింపు వివరాలు, వాట్సాప్ సందేశాలు, గూగుల్ మ్యాప్స్ వినియోగానికి సంబంధించిన గోప్యతా విధానాన్ని చదవండి.',
  ),
  terms: p(
    'Read the terms for using the site, arranging astrology consultations and confirming a visit to the Peetham in Hyderabad.',
    'వెబ్‌సైట్ వినియోగం, జ్యోతిష్య సంప్రదింపులు, హైదరాబాద్‌లోని పీఠానికి సందర్శనకు వర్తించే నిబంధనలు చదవండి.',
  ),
}
export function details(path: string, l: Lang) {
  const key = path.split('/')[0] as Route
  const s = services.find((v) => 'services/' + v.slug === path)
  const ritual = spiritual.find((item) => 'spiritual/' + item.slug === path)
  const title = (ritual?.title ?? s?.name ?? titles[key])?.[l]
  const description = (ritual?.intro ?? s?.summary ?? summaries[key])?.[l]
  const crumbs = [
    { name: pages[''][l], url: url('', l) },
    ...(s ? [{ name: pages[key][l], url: url(key, l) }] : []),
    ...(ritual ? [{ name: spiritualTitle[l], url: url('', l) + '#spiritual' }] : []),
    ...(path ? [{ name: title, url: url(path, l) }] : []),
  ]
  return { title, description, s, ritual, crumbs }
}

const searchTitles: Partial<Record<string, ReturnType<typeof p>>> = {
  'services/dosha-analysis': p(
    'Kuja, Kala Sarpa, Rahu–Ketu & Pitru Doshas',
    'కుజ, కాలసర్ప, రాహు–కేతు, పితృ దోషాలు',
  ),
  'services/career': p('Career & Job Astrology', 'ఉద్యోగం, వృత్తి, వ్యాపార జ్యోతిష్యం'),
  'services/marriage-compatibility': p('Kundali Matching for Marriage', 'వివాహ పొంతన, జాతక పరిశీలన'),
  'services/kundali': p('Kundali & Birth Chart Analysis', 'జన్మ కుండలి విశ్లేషణ'),
  'services/vedic-astrology': p('Vedic Astrology Consultation', 'వేద జ్యోతిష్య సంప్రదింపు'),
  '': p('Vedic Astrologer in Miyapur, Hyderabad', 'మియాపూర్, హైదరాబాద్‌లో వేద జ్యోతిష్యులు'),
  about: business.astrologer,
  services: p('Astrology & Vastu Services in Hyderabad', 'హైదరాబాద్‌లో జ్యోతిష్య, వాస్తు సేవలు'),
  book: p('Book an Astrology Consultation in Miyapur', 'మియాపూర్‌లో జ్యోతిష్య సంప్రదింపు బుకింగ్'),
  contact: p('Contact & Directions to Madeenaguda, Miyapur', 'మదీనాగూడ, మియాపూర్ చిరునామా, ఫోన్ నంబర్'),
  panchangam: p('Hyderabad Panchangam – 7 Days from Today', 'హైదరాబాద్ నేటి పంచాంగం, ఏడు రోజుల వివరాలు'),
  horoscope: p('Horoscope Guide for All 12 Zodiac Signs', '12 రాశుల లక్షణాలు, రాశి ఫలాలు'),
  gallery: p('Pandith Srikanth Siddhanti Photo Gallery', 'పండిట్ శ్రీకాంత్ సిద్ధాంతి గారి చిత్రమాలిక'),
}
const searchDescriptions: Partial<Record<Route, ReturnType<typeof p>>> = {
  '': p(
    'Meet Pandith Srikanth Siddhanti in Madeenaguda, Miyapur, Hyderabad for Vedic astrology, horoscope matching, palmistry and Vastu in Telugu or English.',
    'హైదరాబాద్‌ మదీనాగూడ (మియాపూర్)లో పండిట్ శ్రీకాంత్ సిద్ధాంతి గారిని జాతకం, వివాహ పొంతన, హస్త సాముద్రికం, వాస్తు కోసం తెలుగు లేదా ఆంగ్లంలో సంప్రదించండి.',
  ),
  about: p(
    'Pandith Srikanth Siddhanti has over 20 years of experience in Vedic astrology and Vastu. Learn about his approach to consultations in Hyderabad.',
    'వేద జ్యోతిష్యం, వాస్తులో 20 ఏళ్లకు పైగా అనుభవం ఉన్న పండిట్ శ్రీకాంత్ సిద్ధాంతి గారి పరిచయం, హైదరాబాద్‌లో సంప్రదింపు విధానం తెలుసుకోండి.',
  ),
  contact: p(
    `Call ${business.phone} or use WhatsApp to contact Pandith Srikanth Siddhanti. Find the Peetham near Triveni Talent School, Madeenaguda, Hyderabad.`,
    `హైదరాబాద్‌ మదీనాగూడలో త్రివేణి టాలెంట్ స్కూల్ దగ్గర ఉన్న పీఠానికి దారి చూడండి. పండిట్ శ్రీకాంత్ సిద్ధాంతి గారి సంప్రదింపుకు ${business.phone} నంబరుకు ఫోన్ చేయండి.`,
  ),
  panchangam: p(
    'Check today’s Hyderabad Panchangam and the next six days. Find Tithi, Nakshatra, sunrise, sunset and Rahu Kalam calculated for Hyderabad.',
    'హైదరాబాద్‌లో ఈ రోజు నుంచి ఏడు రోజుల పంచాంగం చూడండి. తిథి, నక్షత్రం, సూర్యోదయం, సూర్యాస్తమయం, రాహుకాలం వివరాలు తెలుసుకోండి.',
  ),
}
const servicePhotos: Record<string, string> = {
  'vedic-astrology': 'reading',
  palmistry: 'palm',
  'thumb-impression': 'thumb',
  'marriage-compatibility': 'marriage-compatibility',
  childbirth: 'family-planning',
  career: 'job-search',
  vastu: 'home-vastu',
  'dosha-analysis': 'reading',
  'graha-dosha': 'graha-dosha-nivarana',
  relationships: 'love-marriage',
  business: 'business-finances',
  family: 'family-planning',
  'black-magic': 'black-magic',
  'vehicle-accidents': 'vehicle-accidents',
  'real-estate': 'real-estate',
}
function preview(d: ReturnType<typeof details>, path: string) {
  if (d.ritual) return d.ritual.image
  if (d.s) {
    if (d.s.slug === 'spiritual-remedies') return '/images/siddhanti-temple.jpg'
    const photo = servicePhotos[d.s.slug]
    return photo ? '/consultations/' + photo + '.webp' : '/art/' + services.indexOf(d.s) + '.webp'
  }
  if (path === 'about') return '/images/siddhanti-temple.jpg'
  if (path === 'gallery') return '/images/siddhanti-throne.jpg'
  return '/art/social.webp'
}
export function metadata(path: string, l: Lang): Metadata {
  const d = details(path, l)
  const canonical = url(path, l)
  const topic = searchTitles[path]?.[l] ?? d.title
  const local =
    (d.s || d.ritual) && topic.length <= 32 ? (l === 'en' ? ' in Hyderabad' : ' – హైదరాబాద్') : ''
  const title = topic + local + ' | ' + business.shortName[l]
  const description = searchDescriptions[path as Route]?.[l] ?? d.description
  const images = [base + preview(d, path)]
  const verification = process.env.GOOGLE_SITE_VERIFICATION
  const bing = process.env.BING_SITE_VERIFICATION
  return {
    title,
    description,
    metadataBase: new URL(base),
    alternates: { canonical, languages: languages(path) },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
    verification: !path
      ? { google: verification || undefined, other: bing ? { 'msvalidate.01': bing } : undefined }
      : undefined,
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: business.name[l],
      type: 'website',
      locale: l + '_IN',
      alternateLocale: l === 'en' ? 'te_IN' : 'en_IN',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
    icons: { icon: '/icon.svg' },
  }
}

export function schema(path: string, l: Lang) {
  const d = details(path, l)
  const { s, ritual, crumbs } = d
  const canonical = url(path, l)
  const id = (value: string) => ({ '@id': value })
  const org = id(base + '/#business'),
    person = id(base + '/#astrologer'),
    site = id(base + '/#website')
  const page = id(canonical + '#page'),
    service = id(canonical + '#service'),
    breadcrumb = id(canonical + '#breadcrumbs')
  const names = locales.map((k) => k + '-IN')
  const isService = !!(s || ritual)
  const summary = searchDescriptions[path as Route]?.[l] ?? d.description
  const photo = base + preview(d, path)
  const questions = s
    ? [[s.question, s.answer], faq[0], faq[4]]
    : !path || path === 'about'
      ? faq
      : []
  const type =
    path === 'contact'
      ? 'ContactPage'
      : path === 'about'
        ? 'AboutPage'
        : path === 'gallery'
          ? 'ImageGallery'
          : path === 'services'
            ? 'CollectionPage'
            : 'WebPage'
  const subject = isService ? service : path === 'about' || path === 'gallery' ? person : org
  const list = id(canonical + '#service-list')
  const graph: Record<string, unknown>[] = [
    {
      ...site,
      '@type': 'WebSite',
      name: business.name[l],
      alternateName: business.shortName[l],
      url: base + '/',
      publisher: org,
      inLanguage: names,
    },
    {
      ...org,
      '@type': 'LocalBusiness',
      name: business.name[l],
      alternateName: business.shortName[l],
      url: url('', l),
      telephone: phone.slice(4),
      image: base + '/images/siddhanti-throne.jpg',
      logo: base + '/icon.svg',
      employee: person,
      hasMap: mapSearch,
      areaServed: business.city[l],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: phone.slice(4),
        contactType: 'appointments',
        availableLanguage: ['English', 'Telugu'],
        url: url('contact', l),
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.street[l],
        addressLocality: business.city[l],
        addressRegion: business.region[l],
        addressCountry: 'IN',
      },
    },
    {
      ...person,
      '@type': 'Person',
      name: business.astrologer[l],
      jobTitle: l === 'en' ? 'Vedic astrologer' : 'వేద జ్యోతిష్యులు',
      worksFor: org,
      knowsLanguage: names,
      url: url('about', l),
      image: base + '/images/siddhanti-temple.jpg',
    },
    {
      ...page,
      '@type': type,
      url: canonical,
      name: path ? d.title : business.name[l],
      description: summary,
      inLanguage: l + '-IN',
      isPartOf: site,
      publisher: org,
      about: subject,
      mainEntity: path === 'services' ? list : subject,
      ...(!path ? { mentions: list } : {}),
      ...(path ? { breadcrumb } : {}),
      ...(isService || path === 'about' || path === 'gallery'
        ? { primaryImageOfPage: { '@type': 'ImageObject', contentUrl: photo } }
        : {}),
      ...(questions.length
        ? {
            hasPart: questions.map(([q, a], index) => ({
              '@type': 'Question',
              ...id(canonical + '#question-' + (index + 1)),
              name: q[l],
              acceptedAnswer: { '@type': 'Answer', text: a[l] },
            })),
          }
        : {}),
    },
  ]
  if (path)
    graph.push({
      ...breadcrumb,
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((v, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: v.name,
        item: v.url,
      })),
    })
  if (isService)
    graph.push({
      ...service,
      '@type': 'Service',
      url: canonical,
      name: d.title,
      serviceType: d.title,
      description: d.description,
      image: photo,
      provider: org,
      areaServed: business.city[l],
      mainEntityOfPage: page,
    })
  if (path === 'services' || !path) {
    const entries = path
      ? services.map((v) => ({ name: v.name[l], link: 'services/' + v.slug }))
      : spiritual.map((v) => ({ name: v.title[l], link: 'spiritual/' + v.slug }))
    graph.push({
      ...list,
      '@type': 'ItemList',
      name: path ? titles.services[l] : spiritualTitle[l],
      itemListElement: entries.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        url: url(item.link, l),
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
