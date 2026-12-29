import { business, pair as p } from '@/lib/business'
export const pages = {
  '': p('Home', 'ముఖపుట'),
  about: p('About', 'మా గురించి'),
  services: p('Our Services', 'మా సేవలు'),
  horoscope: p('Horoscope', 'రాశి ఫలాలు'),
  panchangam: p('Panchangam', 'పంచాంగం'),
  contact: p('Contact', 'సంప్రదించండి'),
  gallery: p('Gallery', 'చిత్రమాలిక'),
  book: p('Book Your Slot', 'మీ స్లాట్ బుక్ చేయండి'),
  privacy: p('Privacy Policy', 'గోప్యతా విధానం'),
  terms: p('Terms & Conditions', 'నిబంధనలు'),
}
export type Route = keyof typeof pages
export const routes = Object.keys(pages) as Route[]
export const titles = {
  ...pages,
  '': p('Vedic Astrologer in Hyderabad', 'హైదరాబాద్‌లో వేద జ్యోతిష్యులు'),
  about: p('About Pandith Srikanth Siddhanti', 'పండిట్ శ్రీకాంత్ సిద్ధాంతి గారి పరిచయం'),
  services: p('Astrology Services', 'జ్యోతిష్య సేవలు'),
  horoscope: p('Explore Your Horoscope', 'మీ రాశి ఫలాలు'),
  contact: p('Contact Us', 'మమ్మల్ని సంప్రదించండి'),
  book: p('Book a Consultation', 'సంప్రదింపు సమయం కోరండి'),
}
export const ui = {
  intro: p(
    'We offer personalised Vedic astrology consultations based on your horoscope, palm lines and thumb impressions. Ask about marriage, career, childbirth or Vastu.',
    'మీ జాతకం, అరచేతి రేఖలు, బొటనవేలి ముద్ర ఆధారంగా సంప్రదాయ వేద జ్యోతిష్య మార్గదర్శనం అందిస్తాం. వివాహం, ఉద్యోగం, సంతానం, వాస్తు గురించి సంప్రదించండి.',
  ),
  about: p(
    'Known for his work in Mantralayam, Pandith Srikanth Siddhanti has over 20 years of experience in Vedic astrology and Vastu. He reads birth charts, palms and thumb impressions to offer personal guidance on marriage, starting a family, work and business.',
    'మంత్రాలయ క్షేత్రంలో ప్రసిద్ధి చెందిన పండిట్ శ్రీకాంత్ సిద్ధాంతి గారికి వాస్తు, జ్యోతిష్య శాస్త్రాల్లో 20 సంవత్సరాలకు పైగా అనుభవం ఉంది. వేద జ్యోతిష్యం, జాతక పరిశీలన, హస్త సాముద్రికం, బొటనవేలి ముద్ర ఆధారంగా వివాహం, సంతాన యోగం, ఉద్యోగం, వ్యాపారం గురించి మార్గదర్శనం అందిస్తున్నారు.',
  ),
  approach: p(
    'He listens to each person’s concerns, examines the horoscope using traditional methods and explains his suggestions and any customary remedies. Over two decades, this personal approach has earned the trust of the families he serves.',
    'ప్రతి ఒక్కరి సమస్యను శ్రద్ధగా ఆలకించి, వారి జాతకాన్ని సంప్రదాయ పద్ధతుల్లో పరిశీలించి, తగిన సూచనలు, పరిహార మార్గాలు తెలియజేయడం ఆయన ప్రత్యేకత. గత రెండు దశాబ్దాలుగా తన జ్ఞానం, అనుభవం, ఆధ్యాత్మిక సేవాభావంతో ఎందరో భక్తుల అభిమానాన్ని, ఆదరణను పొందారు.',
  ),
  purpose: p(
    'Our aim is to help you understand the questions you face in daily life through the traditions of astrology and spiritual practice.',
    'జ్యోతిష్య శాస్త్రం ద్వారా జీవితంలోని వివిధ సమస్యలపై అవగాహన కల్పిస్తూ, ఆధ్యాత్మికతతో కూడిన సరైన మార్గదర్శకత్వాన్ని అందించడమే మా ముఖ్య ఉద్దేశం.',
  ),
  motto: p(
    'Traditional astrology · Guidance rooted in experience · Spiritual service',
    'సంప్రదాయ జ్యోతిష్య జ్ఞానం · అనుభవంతో కూడిన మార్గదర్శకత్వం · ఆధ్యాత్మిక సేవాభావం',
  ),
  read: p('Read More', 'మరింత చదవండి'),
  all: p('View All Services', 'అన్ని సేవలు చూడండి'),
  call: p('Call Now', 'ఫోన్ చేయండి'),
  wa: p('WhatsApp', 'వాట్సాప్'),
  book: p('Book Your Consultation', 'సంప్రదింపు సమయం కోరండి'),
  via: p('Book via WhatsApp', 'వాట్సాప్‌లో బుక్ చేయండి'),
  explore: p('Explore Our Services', 'మా సేవలు చూడండి'),
  faq: p('Frequently Asked Questions', 'తరచుగా అడిగే ప్రశ్నలు'),
  related: p('Related Services', 'సంబంధిత సేవలు'),
  enquire: p('Enquire on WhatsApp', 'వాట్సాప్‌లో అడగండి'),
  confirm: p(
    'Please confirm your appointment time and meeting place directly with Pandith Srikanth Siddhanti.',
    'పండిట్ శ్రీకాంత్ సిద్ధాంతి గారితో సమయం, స్థలం నిర్ధారించుకున్న తర్వాతే మీ సంప్రదింపు ఖరారవుతుంది.',
  ),
  bring: p(
    'Bring your date, time and place of birth if you know them, along with any questions. Let us know if your birth time is approximate.',
    'మీకు తెలిసినంతవరకు జన్మ తేదీ, సమయం, స్థలం వివరాలు, మీ ప్రశ్నలు తీసుకురండి. జన్మ సమయం అంచనా అయితే ముందే చెప్పండి.',
  ),
}
export const faq = [
  [
    p('How do I arrange a consultation?', 'సంప్రదింపు సమయం ఎలా కోరాలి?'),
    p(
      `Call ${business.phone} or send a WhatsApp message with your question and preferred date. In-person consultations in Madeenaguda, Hyderabad are available in Telugu and English.`,
      `${business.phone} నంబరుకు ఫోన్ చేయండి లేదా మీ ప్రశ్న, అనువైన తేదీని వాట్సాప్‌లో పంపండి. హైదరాబాద్‌లోని మదీనాగూడలో తెలుగు, ఆంగ్ల భాషల్లో ప్రత్యక్షంగా సంప్రదించవచ్చు.`,
    ),
  ],
  [
    p('Where do consultations take place?', 'ఎక్కడ కలవాలి?'),
    p(
      `We meet in person at ${business.name.en}, ${business.street.en}, Hyderabad.`,
      'హైదరాబాద్‌లోని మదీనాగూడ (మియాపూర్), మైత్రి నగర్ వెంకటేశ్వర స్వామి ఆలయ ఆర్చ్, త్రివేణి టాలెంట్ స్కూల్ దగ్గర, ఇంటి నం. 5-194/A వద్ద కలవండి.',
    ),
  ],
  [p('What information should I bring?', 'ఏ వివరాలు తీసుకురావాలి?'), ui.bring],
  [
    p('Can I consult an astrologer without an exact birth time?', 'జన్మ సమయం కచ్చితంగా తెలియకపోతే ఎలా?'),
    p(
      'Yes. If your birth time is uncertain, ask about palmistry (Hasta Samudrikam) or thumb impression astrology. Mention whether your birth time is approximate or unknown.',
      'జన్మ సమయం తెలియకపోయినా హస్త సాముద్రికం లేదా బొటనవేలి ముద్ర ఆధారంగా సంప్రదించవచ్చు. సమయం అంచనా మాత్రమే అయితే ఆ విషయం ముందే చెప్పండి.',
    ),
  ],
  [p('How do I confirm an appointment?', 'సమయాన్ని ఎలా నిర్ధారించుకోవాలి?'), ui.confirm],
]
