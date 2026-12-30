export type Lang = 'en' | 'te'
export const locales = ['en', 'te'] as const
export const siteRoot = (l: Lang) => '/' + l
export type Pair = { en: string; te: string }
export const pair = (en: string, te: string): Pair => ({ en, te })
export const business = {
  name: pair('Sri Guru Brundavana Jyothishya Peetham', 'శ్రీ గురు బృందావన జ్యోతిష్య పీఠం'),
  shortName: pair('Sri Guru Brundavana', 'శ్రీ గురు బృందావన'),
  subtitle: pair('Jyothishya Peetham', 'జ్యోతిష్య పీఠం'),
  astrologer: pair('Pandith Srikanth Siddhanti', 'పండిట్ శ్రీకాంత్ సిద్ధాంతి'),
  shortAstrologer: pair('Srikanth Siddhanti', 'శ్రీకాంత్ సిద్ధాంతి'),
  street: pair(
    'Mythri Nagar Venkateshwara Swami Temple Arch, near Triveni Talent School, House No. 5-194/A, Madeenaguda (Miyapur)',
    'మైత్రి నగర్ వెంకటేశ్వర స్వామి ఆలయ ఆర్చ్, త్రివేణి టాలెంట్ స్కూల్ దగ్గర, ఇంటి నం. 5-194/A, మదీనాగూడ (మియాపూర్)',
  ),
  city: pair('Hyderabad', 'హైదరాబాద్'),
  region: pair('Telangana', 'తెలంగాణ'),
  country: pair('India', 'భారతదేశం'),
  phone: '+91 6366888444',
  consultationFee: '₹499',
  languages: [pair('Telugu', 'తెలుగు'), pair('English', 'ఆంగ్లం')],
  timeZone: 'Asia/Kolkata',
  type: pair('Direct Consultation', 'ప్రత్యక్ష సంప్రదింపు'),
}
// Google matches the business near Triveni Talent School by name. The full landmark address resolves elsewhere.
const destination = encodeURIComponent(
  process.env.NEXT_PUBLIC_MAP_LOCATION?.trim() ||
    'Sri Guru Brundavana Jyothishyapitam, Madinaguda, Hyderabad',
)
export const mapSearch = 'https://www.google.com/maps/search/?api=1&query=' + destination
export const mapEmbed = (l: Lang) =>
  'https://www.google.com/maps?q=' + destination + '&hl=' + l + '&z=17&output=embed'
const number = business.phone.replace(/\s/g, '')
export const phone = 'tel:' + number,
  whatsapp = 'https://wa.me/' + number.slice(1)
export const address = (l: Lang) =>
  [business.street[l], business.city[l], business.region[l], business.country[l]].join(', ')
export const enquiry = (l: Lang, topic: string) =>
  whatsapp +
  '?text=' +
  encodeURIComponent(
    l === 'en'
      ? `Namaste, ${business.name.en}. I would like to enquire about an in-person consultation for ${topic} in ${business.city.en}. Please confirm availability.`
      : `నమస్కారం, ${business.name.te}. ${topic} గురించి హైదరాబాద్‌లో ప్రత్యక్షంగా సంప్రదించాలనుకుంటున్నాను. అందుబాటులో ఉన్న సమయాలు తెలియజేయండి.`,
  )
export const today = (now: Date = new Date()) =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: business.timeZone }).format(now)
export const localized = (date: string, l: Lang) =>
  new Date(date + 'T12:00:00+05:30').toLocaleDateString(l + '-IN', {
    timeZone: business.timeZone,
    dateStyle: 'long',
  })

export const branches = [
  pair('Ongole', 'ఒంగోలు'),
  pair('Tirupati', 'తిరుపతి'),
  pair('Visakhapatnam', 'విశాఖపట్నం'),
  pair('Vijayawada', 'విజయవాడ'),
  pair('Rajamundry', 'రాజమండ్రి'),
  pair('Guntur', 'గుంటూరు'),
  pair('Kakinada', 'కాకినాడ'),
  pair('Krishna', 'కృష్ణా'),
  pair('Bhimavaram', 'భీమవరం'),
  pair('Vizayanagaram', 'విజయనగరం'),
  pair('Anatapur', 'అనంతపురం'),
  pair('Mahaboob Nagar', 'మహబూబ్ నగర్'),
  pair('East Godavari', 'తూర్పు గోదావరి'),
  pair('West Godavari', 'పశ్చిమ గోదావరి'),
  pair('Chennai', 'చెన్నై'),
  pair('Banglore', 'బెంగళూరు'),
  pair('Mumbai', 'ముంబై'),
] as const
