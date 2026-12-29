import { pair as p, type Pair } from '@/lib/business'

export const spiritualTitle = p('Spiritual Services & Guidance', 'దైవిక సేవలు మరియు ఆధ్యాత్మిక మార్గదర్శనం')
export type SpiritualService = {
  slug: string
  title: Pair
  summary: Pair
  image: string
  alt: Pair
  intro: Pair
  points: Pair[]
  bookingSlug?: string
}

export const spiritual: SpiritualService[] = [
  {
    slug: 'sarpa-samskara',
    title: p('Sarpa Samskara Puja', 'సర్ప సంస్కార పూజ'),
    summary: p(
      'Ashlesha Bali Puja, Naga Pratishtha & Rahu–Ketu Shanti',
      'ఆశ్లేష బలి పూజ, నాగ ప్రతిష్ఠ, రాహు–కేతు శాంతి',
    ),
    image: '/spiritual/naga.webp',
    alt: p('Two stone Nagas adorned with flowers', 'పూలతో అలంకరించిన జంట నాగ ప్రతిమలు'),
    intro: p(
      'Discuss Sarpa Samskara, Naga Pratishtha and Rahu–Ketu Shanti with the astrologer in Miyapur. Ask how each fits your family’s traditions.',
      'మియాపూర్‌లో సర్ప సంస్కారం, నాగ ప్రతిష్ఠ, రాహు–కేతు శాంతి గురించి చర్చించండి. మీ కుటుంబ ఆచారాలకు ఏ పూజ సరిపోతుందో తెలుసుకోండి.',
    ),
    points: [
      p(
        'Discuss when families traditionally observe Sarpa Samskara Puja.',
        'సర్ప సంస్కార పూజను సంప్రదాయంగా ఏ సందర్భాల్లో చేస్తారో తెలుసుకోండి.',
      ),
      p(
        'Learn about the offerings made during Ashlesha Bali Puja.',
        'ఆశ్లేష బలి పూజలో సమర్పించే నైవేద్యాల గురించి అడగండి.',
      ),
      p('Ask how a Naga Pratishtha ceremony is arranged.', 'నాగ ప్రతిష్ఠకు కావలసిన ఏర్పాట్ల గురించి చర్చించండి.'),
      p(
        'Understand the place of Rahu–Ketu Shanti in a horoscope reading.',
        'జాతక పరిశీలనలో రాహు–కేతు శాంతి ప్రాముఖ్యాన్ని తెలుసుకోండి.',
      ),
    ],
  },
  {
    slug: 'kuja-graha-shanti',
    title: p('Kuja Graha Shanti Puja', 'కుజగ్రహ శాంతి పూజ'),
    summary: p(
      'Sri Subrahmanya Swamy Abhishekam & Kuja Dosha Nivarana Homam',
      'శ్రీ సుబ్రహ్మణ్య స్వామి అభిషేకం, కుజదోష నివారణ హోమం',
    ),
    image: '/spiritual/kuja.webp',
    alt: p('Kuja seated on a ram between temple lamps', 'దీపాల మధ్య మేష వాహనంపై కుజ గ్రహ ప్రతిమ'),
    intro: p(
      'Ask how Kuja is placed in your birth chart and discuss Kuja Shanti, Subrahmanya Abhishekam and marriage compatibility.',
      'జాతకంలో కుజుడి స్థానం, వివాహ పొంతన, కుజ శాంతి పూజ, సుబ్రహ్మణ్య స్వామి అభిషేకం గురించి జ్యోతిష్యులతో చర్చించండి.',
    ),
    points: [
      p(
        'Review your chart and ask when Kuja Graha Shanti Puja is suggested.',
        'మీ జాతకాన్ని పరిశీలించి కుజగ్రహ శాంతి పూజను ఎప్పుడు సూచిస్తారో తెలుసుకోండి.',
      ),
      p(
        'Learn how families prepare for Sri Subrahmanya Swamy Abhishekam.',
        'శ్రీ సుబ్రహ్మణ్య స్వామి అభిషేకానికి ఎలా సిద్ధం కావాలో అడగండి.',
      ),
      p(
        'Discuss the purpose and sequence of Kuja Dosha Nivarana Homam.',
        'కుజదోష నివారణ హోమం ఉద్దేశం, నిర్వహించే క్రమం గురించి చర్చించండి.',
      ),
    ],
  },
  {
    slug: 'navagraha-shanti',
    title: p('Navagraha Shanti Puja', 'నవగ్రహ శాంతి పూజ'),
    summary: p(
      'Navagraha Kalasha Sthapana & Navagraha Shanti Homam',
      'నవగ్రహ కలశ స్థాపన, నవగ్రహ శాంతి హోమం',
    ),
    image: '/spiritual/navagraha.webp',
    alt: p('The nine Navagraha deities with flowers and lamps', 'పూలు, దీపాలతో అలంకరించిన నవగ్రహ విగ్రహాలు'),
    intro: p(
      'Navagraha Shanti honours the nine Grahas. Ask about the purpose of the puja, Kalasha Sthapana and how to prepare for a homam.',
      'నవగ్రహ శాంతి పూజలో తొమ్మిది గ్రహాలను ఆరాధిస్తారు. కలశ స్థాపన ప్రాముఖ్యం, హోమానికి కావలసిన ఏర్పాట్ల గురించి తెలుసుకోండి.',
    ),
    points: [
      p(
        'Discuss the intention behind your Navagraha Shanti Puja.',
        'మీరు నవగ్రహ శాంతి పూజ చేయాలనుకుంటున్న సంకల్పం గురించి చర్చించండి.',
      ),
      p(
        'Learn the significance of arranging the sacred vessels for Navagraha Kalasha Sthapana.',
        'నవగ్రహ కలశ స్థాపనలో కలశాల అమరిక, వాటి ప్రాముఖ్యం తెలుసుకోండి.',
      ),
      p(
        'Ask how the family participates in Navagraha Shanti Homam.',
        'నవగ్రహ శాంతి హోమంలో కుటుంబ సభ్యులు ఎలా పాల్గొనవచ్చో అడగండి.',
      ),
    ],
  },
  {
    slug: 'mangalya-dosha',
    title: p('Mangalya Dosha Analysis', 'మాంగళ్య దోష పరిశీలన'),
    summary: p('Arati Chettu Vivaham & Shiva Parvati Aradhana', 'అరటి చెట్టు వివాహం, శివ పార్వతి ఆరాధన'),
    image: '/spiritual/arati.webp',
    alt: p(
      'Two banana plants dressed for a marriage ritual',
      'వివాహ ఆచారం కోసం అలంకరించిన రెండు అరటి మొక్కలు',
    ),
    intro: p(
      'Discuss Mangalya Dosha in a birth chart, the banana plant marriage ritual and Shiva Parvati worship before a wedding.',
      'వివాహానికి ముందు జాతకంలో మాంగళ్య దోష పరిశీలన, అరటి చెట్టు వివాహం, శివపార్వతుల ఆరాధన గురించి తెలుసుకోండి.',
    ),
    points: [
      p(
        'Review the birth details traditionally considered in Mangalya Dosha analysis.',
        'మాంగళ్య దోష పరిశీలనలో పరిగణించే జన్మ వివరాలను చర్చించండి.',
      ),
      p(
        'Ask about the symbolism of Arati Chettu Vivaham, a ritual involving a banana plant.',
        'అరటి చెట్టు వివాహం అనే ఆచారం వెనుక భావాన్ని తెలుసుకోండి.',
      ),
      p(
        'Discuss Shiva Parvati worship and how it fits your family tradition.',
        'మీ కుటుంబ సంప్రదాయంలో శివపార్వతుల ఆరాధన గురించి మాట్లాడండి.',
      ),
    ],
  },
  {
    slug: 'shani-dosha',
    title: p('Shani Dosha Analysis', 'శని దోష పరిశీలన'),
    summary: p(
      'Horoscope review of Shani position, Elinati Shani & Ashtama Shani',
      'జాతకంలో శని స్థితి, ఏలినాటి శని, అష్టమ శని ప్రభావాల పరిశీలన',
    ),
    image: '/spiritual/shani.webp',
    alt: p('A stone idol of Shani with a crow', 'కాకి వాహనంతో శని దేవుని ప్రతిమ'),
    intro: p(
      'Examine Shani’s position in your horoscope, Elinati Shani, and Ashtama Shani through traditional Vedic astrology.',
      'జాతకంలో శని గ్రహ స్థితి, ఏలినాటి శని, అష్టమ శని ప్రభావాలను సంప్రదాయ జ్యోతిష్య పద్ధతిలో పరిశీలించడం.',
    ),
    points: [
      p('Locate Shani and the Moon in your birth chart.', 'జన్మ జాతకంలో శని, చంద్రుని స్థానాలను పరిశీలించండి.'),
      p(
        'Learn how the period called Elinati Shani is identified.',
        'ఏలినాటి శని కాలాన్ని ఎలా గుర్తిస్తారో తెలుసుకోండి.',
      ),
      p('Ask how Ashtama Shani differs from Elinati Shani.', 'అష్టమ శనికి, ఏలినాటి శనికి మధ్య తేడా తెలుసుకోండి.'),
      p(
        'Discuss your present concerns and the prayers observed in your family.',
        'ప్రస్తుత సందేహాలు, మీ కుటుంబంలో పాటించే పూజా విధానాలు చర్చించండి.',
      ),
    ],
  },
  {
    slug: 'vedic-homams',
    title: p('Vedic Homams', 'వైదిక హోమాలు'),
    summary: p(
      'Navagraha Shanti, Maha Mrityunjaya, Chandi & Rudra Homam',
      'నవగ్రహ శాంతి, మహా మృత్యుంజయ, చండీ, రుద్ర హోమాలు',
    ),
    image: '/spiritual/homam.webp',
    alt: p('A sacred fire in a flower-decorated homa kundam', 'పూలతో అలంకరించిన హోమగుండంలో అగ్ని'),
    intro: p(
      'Compare Navagraha Shanti, Maha Mrityunjaya, Chandi and Rudra homams. Discuss the occasion and your family’s customs.',
      'నవగ్రహ శాంతి, మహా మృత్యుంజయ, చండీ, రుద్ర హోమాల మధ్య తేడాలు తెలుసుకోండి. మీ సందర్భం, కుటుంబ ఆచారాల గురించి చర్చించండి.',
    ),
    points: [
      p(
        'Navagraha Shanti Homam honours the nine Grahas with prayers and offerings.',
        'నవగ్రహ శాంతి హోమంలో తొమ్మిది గ్రహాలకు ఆహుతులు సమర్పిస్తారు.',
      ),
      p(
        'Maha Mrityunjaya Homam centres on the Maha Mrityunjaya mantra.',
        'మహా మృత్యుంజయ హోమంలో మృత్యుంజయ మంత్ర జపానికి ప్రాధాన్యం ఉంటుంది.',
      ),
      p(
        'Chandi Homam is a form of worship dedicated to Goddess Chandi.',
        'చండీ హోమంలో చండీ దేవిని ఆరాధిస్తారు.',
      ),
      p(
        'Rudra Homam is dedicated to Lord Shiva in the form of Rudra.',
        'రుద్ర హోమంలో శివుని రుద్ర స్వరూపాన్ని పూజిస్తారు.',
      ),
    ],
  },
  {
    slug: 'ashlesha-bali',
    title: p('Ashlesha Bali Sarpa Dosha Nivarana Puja', 'ఆశ్లేష బలి సర్పదోష నివారణ పూజ'),
    summary: p(
      'Traditional Naga mandala & kalasha puja during Ashlesha Nakshatra',
      'ఆశ్లేష నక్షత్రంలో నాగుల ముగ్గు, కలశ స్థాపనతో సర్పదోష పూజ',
    ),
    image: '/spiritual/ashlesha-bali.webp',
    alt: p(
      'A kalasha and two Naga designs prepared for Ashlesha Bali',
      'ఆశ్లేష బలి పూజకు సిద్ధం చేసిన కలశం, నాగుల ముగ్గులు',
    ),
    intro: p(
      'Ashlesha Bali is a form of Naga worship. Ask about Ashlesha Nakshatra, the offerings, the date and what your family should bring.',
      'ఆశ్లేష బలి నాగారాధనలో ఒక పూజ. ఆశ్లేష నక్షత్రం ప్రాముఖ్యం, పూజ తేదీ, నైవేద్యాలు, తీసుకురావలసిన సామగ్రి గురించి అడగండి.',
    ),
    points: [
      p(
        'Discuss the chart reading that prompted your question about Sarpa Dosha.',
        'సర్పదోషం గురించి సందేహం కలిగించిన జాతక అంశాలను చర్చించండి.',
      ),
      p(
        'Learn why Ashlesha Nakshatra is associated with this worship.',
        'ఈ పూజలో ఆశ్లేష నక్షత్రానికి ఉన్న ప్రాముఖ్యం తెలుసుకోండి.',
      ),
      p(
        'Ask about the Naga designs, the kalasha and the offerings used in the puja.',
        'నాగుల ముగ్గులు, కలశం, పూజలో సమర్పించే నైవేద్యాల గురించి అడగండి.',
      ),
      p(
        'Confirm the date, venue and items your family should bring.',
        'పూజ తేదీ, స్థలం, మీ కుటుంబం తీసుకురావలసిన సామగ్రి నిర్ధారించుకోండి.',
      ),
    ],
  },
  {
    slug: 'vastu-dosha-puja',
    title: p('Vastu Dosha Nivarana Puja', 'వాస్తు దోష నివారణ పూజ'),
    summary: p(
      'Vastu mandala & kalasha puja for homes, offices & new buildings',
      'ఇల్లు, కార్యాలయం, నూతన భవనాలకు వాస్తు మండల, కలశ పూజ',
    ),
    image: '/spiritual/vastu-puja.webp',
    alt: p('A Vastu mandala with a brass kalasha and lamps', 'ఇత్తడి కలశం, దీపాలతో వాస్తు మండలం'),
    intro: p(
      'Planning a Vastu puja for your home or workplace? Bring your floor plan and discuss the mandala, kalasha and arrangements at the property.',
      'ఇంట్లో లేదా కార్యాలయంలో వాస్తు పూజ చేయాలనుకుంటున్నారా? భవనం ప్లాన్ తీసుకువచ్చి వాస్తు మండలం, కలశం, పూజ ఏర్పాట్ల గురించి చర్చించండి.',
    ),
    points: [
      p(
        'Share a floor plan and indicate the main entrance and room directions.',
        'భవనం ప్లాన్‌లో ప్రధాన ద్వారం, గదుల దిశలు చూపించండి.',
      ),
      p(
        'Explain the specific Vastu concern you would like to discuss.',
        'వాస్తుకు సంబంధించి మీకు ఉన్న ప్రత్యేక సందేహాన్ని వివరించండి.',
      ),
      p(
        'Learn the significance of the Vastu mandala and kalasha in the ceremony.',
        'పూజలో వాస్తు మండలం, కలశం ప్రాముఖ్యం తెలుసుకోండి.',
      ),
      p(
        'Discuss a suitable date and the preparations needed at the property.',
        'పూజకు అనువైన తేదీ, ఆ స్థలంలో చేయాల్సిన ఏర్పాట్లు చర్చించండి.',
      ),
    ],
  },
  {
    slug: 'thumb-reading',
    bookingSlug: 'thumb-impression',
    title: p('Thumb Impression Reading', 'బొటనవేలి ముద్ర పరిశీలన'),
    summary: p(
      'Traditional thumb-print loops & whorls reading for birth guidance',
      'బొటనవేలి ముద్రలోని రేఖలు, సుడుల ఆధారంగా ప్రత్యక్ష జ్యోతిష్య పరిశీలన',
    ),
    image: '/spiritual/thumb-reading.webp',
    alt: p(
      'An astrologer examining a thumb impression with a couple',
      'దంపతుల సమక్షంలో బొటనవేలి ముద్రను పరిశీలిస్తున్న జ్యోతిష్యులు',
    ),
    intro: p(
      'Learn what happens during a thumb reading in Miyapur, how the impression is taken and how loops and whorls are examined.',
      'మియాపూర్‌లో ప్రత్యక్ష సంప్రదింపు సమయంలో బొటనవేలి ముద్ర ఎలా తీసుకుంటారో, వంపులు, వలయాలు, సుడులను ఎలా పరిశీలిస్తారో తెలుసుకోండి.',
    ),
    points: [
      p(
        'Ask how a clear thumb impression is taken during your visit.',
        'సంప్రదింపు సమయంలో బొటనవేలి ముద్రను స్పష్టంగా ఎలా తీసుకుంటారో అడగండి.',
      ),
      p(
        'Look at the curves, loops and whorls in the impression.',
        'ముద్రలోని వంపులు, వలయాలు, సుడులను పరిశీలించండి.',
      ),
      p(
        'Learn how a thumb impression reading differs from a palm reading.',
        'బొటనవేలి ముద్ర పరిశీలనకు, హస్త సాముద్రికానికి మధ్య తేడా తెలుసుకోండి.',
      ),
      p(
        'Discuss your questions if you are unsure of your time of birth.',
        'పుట్టిన సమయం కచ్చితంగా తెలియకపోతే మీ సందేహాలను చర్చించండి.',
      ),
    ],
  },
  {
    slug: 'palm-reading',
    bookingSlug: 'palmistry',
    title: p('Palm Reading', 'అరచేతి రేఖల పరిశీలన'),
    summary: p(
      'Hasta Samudrikam reading of heart, head & life palm lines',
      'హస్త సాముద్రికంలో అరచేతి ప్రధాన రేఖలు, గుర్తుల పరిశీలన',
    ),
    image: '/spiritual/palm-reading.webp',
    alt: p('An astrologer studying the lines of an open palm', 'అరచేతి రేఖలను పరిశీలిస్తున్న జ్యోతిష్యులు'),
    intro: p(
      'During a palm reading, compare the heart, head and life lines on both hands. Ask how these markings are interpreted in Hasta Samudrikam.',
      'రెండు అరచేతుల్లో హృదయ, బుద్ధి, జీవన రేఖలను పోల్చి చూడండి. హస్త సాముద్రికంలో ఈ గుర్తులను ఎలా అర్థం చేసుకుంటారో అడగండి.',
    ),
    points: [
      p(
        'Compare the shape and markings of your two palms.',
        'రెండు అరచేతుల ఆకారం, గుర్తులను పోల్చి చూడండి.',
      ),
      p(
        'Identify the lines traditionally called the heart, head and life lines.',
        'హృదయ రేఖ, బుద్ధి రేఖ, జీవన రేఖలను గుర్తించండి.',
      ),
      p(
        'Ask how the main lines and raised areas of the palm are read together.',
        'ప్రధాన రేఖలు, అరచేతిలోని పర్వతాలను కలిపి ఎలా పరిశీలిస్తారో అడగండి.',
      ),
      p(
        'Bring a question about work or relationships to guide the conversation.',
        'ఉద్యోగం లేదా సంబంధాల గురించి మీకు ఉన్న ప్రశ్నతో చర్చ ప్రారంభించండి.',
      ),
    ],
  },
]
