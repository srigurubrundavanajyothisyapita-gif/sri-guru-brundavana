import { pair as p, type Pair } from '@/lib/business'
function service(
  slug: string,
  name: Pair,
  summary: Pair,
  context: Pair,
  topics: Pair,
  bring: Pair,
  question: Pair,
  answer: Pair,
  related: number[],
) {
  return { slug, name, summary, context, topics, bring, question, answer, related }
}
export const services = [
  service(
    'vedic-astrology',
    p('Vedic Astrology & Horoscope Reading', 'వేద జ్యోతిష్యం మరియు జాతక పరిశీలన'),
    p(
      'A Vedic astrology consultation starts with your birth chart. Bring your date, time and place of birth and a question about family or work.',
      'వేద జ్యోతిష్య సంప్రదింపు జన్మ జాతకంతో మొదలవుతుంది. పుట్టిన తేదీ, సమయం, స్థలంతో పాటు కుటుంబం లేదా ఉద్యోగం గురించి మీ ప్రశ్న తీసుకురండి.',
    ),
    p(
      'Jyotisha considers the rising sign, the Moon and planetary periods together. Their different perspectives can open a conversation about recurring patterns.',
      'జ్యోతిష్యంలో లగ్నం, చంద్రుని స్థానం, గ్రహ దశలను కలిపి పరిశీలిస్తారు. జీవితంలో మళ్లీ మళ్లీ ఎదురయ్యే పరిస్థితుల గురించి చర్చించడానికి ఇవి ఆధారం.',
    ),
    p(
      'Your birth details and the rising sign|The Moon sign and birth star|How the twelve houses relate to everyday life|Planetary positions and their traditional meanings|Dasha periods and current transits|Questions about the choices you face now',
      'జన్మ వివరాలు, లగ్నం|జన్మ రాశి, నక్షత్రం|రోజువారీ జీవితంలో పన్నెండు భావాల ప్రాధాన్యం|గ్రహ స్థానాలు, సంప్రదాయ అర్థాలు|దశలు, ప్రస్తుత గోచారం|ప్రస్తుత నిర్ణయాలపై మీ సందేహాలు',
    ),
    p('Choose one decision to start with.', 'ముందుగా ఒక ముఖ్య నిర్ణయాన్ని ఎంచుకోండి.'),
    p('Do I need an existing chart?', 'జాతక చక్రం ఇప్పటికే ఉండాలా?'),
    p(
      'Birth details are a useful starting point. Bring a previous chart if you would like to compare readings.',
      'జన్మ వివరాలతో ప్రారంభించవచ్చు. పోల్చి చూడాలనుకుంటే పాత జాతకం తీసుకురండి.',
    ),
    [1, 13],
  ),
  service(
    'kundali',
    p('Kundali and Birth Chart Analysis', 'జన్మ కుండలి విశ్లేషణ'),
    p(
      'A Kundali reading explains your Lagna, Moon sign and planetary periods. Bring an existing birth chart or your birth details for review.',
      'జన్మ కుండలి విశ్లేషణలో లగ్నం, చంద్ర రాశి, గ్రహ దశలను వివరిస్తారు. మీ వద్ద ఉన్న జాతకం లేదా జన్మ వివరాలు తీసుకురండి.',
    ),
    p(
      'The Lagna, or rising sign, marks the first house of the birth chart. Two people born on the same day can have different ascendants and different chart readings.',
      'లగ్నం నుంచి భావాల గణన మొదలవుతుంది. ఒకే రోజు పుట్టిన ఇద్దరికి వేర్వేరు లగ్నాలు, జాతక విశేషాలు ఉండవచ్చు.',
    ),
    p('Ascendant and houses|Moon sign|Planetary periods', 'లగ్నం, భావాలు|చంద్ర రాశి|గ్రహ దశలు'),
    p('Bring any birth record that notes the time.', 'జన్మ సమయం నమోదైన పత్రం ఉంటే తీసుకురండి.'),
    p('What if my birth time is approximate?', 'జన్మ సమయం సుమారుగా తెలిస్తే?'),
    p(
      'Share the range you know. Ask which parts of the chart might change within it.',
      'మీకు తెలిసిన సమయ పరిధిని చెప్పండి. ఆ వ్యవధిలో జాతకంలో ఏయే అంశాలు మారవచ్చో అడగండి.',
    ),
    [0, 11],
  ),
  service(
    'marriage-compatibility',
    p('Marriage Compatibility & Guidance', 'వివాహ పొంతన మరియు వివాహ సంబంధిత సూచనలు'),
    p(
      'Kundali matching compares both partners’ birth charts. Bring both sets of birth details to discuss marriage compatibility and Kuja Dosha.',
      'వివాహ పొంతన కోసం వధూవరుల జాతకాలను పోల్చి చూస్తారు. వివాహ అనుకూలత, కుజదోషం గురించి చర్చించేందుకు ఇద్దరి జన్మ వివరాలు తీసుకురండి.',
    ),
    p(
      'In traditional matching, birth stars are compared across several kootas. Families may give different weight to each factor. Both partners’ wishes and consent come first.',
      'సంప్రదాయంలో జన్మ నక్షత్రాల ఆధారంగా అనేక కూటాలను పోలుస్తారు. కుటుంబాల ఆచారాలను బట్టి వాటి ప్రాధాన్యం మారవచ్చు. ఇద్దరి అభిప్రాయం, సమ్మతి ప్రధానం.',
    ),
    p(
      'Comparing both birth charts with consent|Birth stars and traditional matching criteria|What a matching score can and cannot tell you|Questions about Kuja Dosha|Concerns about delays or a proposed match|Expectations to discuss together before marriage',
      'ఇద్దరి అనుమతితో జాతకాల పోలిక|జన్మ నక్షత్రాలు, సంప్రదాయ పొంతన పద్ధతులు|పొంతన గుణాల అర్థం, పరిమితులు|కుజ దోషంపై సందేహాలు|వివాహ జాప్యం లేదా సంబంధంపై ఆందోళనలు|వివాహానికి ముందు చర్చించాల్సిన పరస్పర అంచనాలు',
    ),
    p(
      'Use both partners’ birth details only with permission.',
      'ఇద్దరి అనుమతితోనే వారి జన్మ వివరాలు తీసుకురండి.',
    ),
    p('Can a score decide a marriage?', 'గుణాల సంఖ్యతో వివాహం నిర్ణయించవచ్చా?'),
    p(
      'No. Discuss values, respect, safety and everyday plans together regardless of any chart comparison.',
      'లేదు. జాతక పొంతన ఎలా ఉన్నా విలువలు, గౌరవం, భద్రత, భవిష్యత్ ప్రణాళికల గురించి కలిసి మాట్లాడుకోండి.',
    ),
    [3, 10],
  ),
  service(
    'relationships',
    p('Love and Marriage Guidance', 'ప్రేమ, వివాహ మార్గదర్శనం'),
    p(
      'Ask about marriage delays, family objections to a love marriage or communication with your partner during a private consultation.',
      'వివాహం ఆలస్యం, ప్రేమ వివాహానికి కుటుంబ సభ్యుల అభ్యంతరాలు లేదా భాగస్వామితో మనస్పర్థల గురించి వ్యక్తిగతంగా చర్చించండి.',
    ),
    p(
      'Venus and the seventh house often frame a traditional discussion of partnership. Your own experience gives those symbols meaning.',
      'భాగస్వామ్యం గురించి చర్చించేటప్పుడు శుక్రుడిని, సప్తమ భావాన్ని పరిశీలిస్తారు. మీ అనుభవాల ఆధారంగా వాటిని అర్థం చేసుకోవచ్చు.',
    ),
    p('Communication|Personal boundaries|Commitment', 'సంభాషణ|వ్యక్తిగత హద్దులు|నిబద్ధత'),
    p(
      'Think of a recurring situation you want to understand.',
      'తరచూ ఎదురయ్యే ఒక సందర్భాన్ని గుర్తు చేసుకోండి.',
    ),
    p('Can I come on my own?', 'నేను ఒక్కరినే రావచ్చా?'),
    p(
      'You can discuss your own choices without sharing another person’s private details.',
      'ఇతరుల వ్యక్తిగత వివరాలు పంచుకోకుండా మీ నిర్ణయాల గురించి మాట్లాడవచ్చు.',
    ),
    [2, 6],
  ),
  service(
    'career',
    p('Career, Business & Financial Guidance', 'ఉద్యోగం, వ్యాపారం మరియు ఆర్థిక పరిస్థితులపై మార్గదర్శనం'),
    p(
      'A career astrology reading focuses on your current job search, a change of role or the decision to start a business in light of your birth chart.',
      'ఉద్యోగ అన్వేషణ, వృత్తిలో మార్పు లేదా వ్యాపారం ప్రారంభించాలనే ఆలోచన గురించి మీ జన్మ జాతకం ఆధారంగా చర్చించండి.',
    ),
    p(
      'In Vedic astrology, the tenth house relates to work and public responsibilities. Your consultation can focus on how these themes relate to your interests and the roles you are considering.',
      'దశమ భావం వృత్తి, సామాజిక బాధ్యతలను సూచిస్తుందని సంప్రదాయం. మీ ఆసక్తులతో కలిపి పరిశీలిస్తే మార్గదర్శకులను అడగాల్సిన ప్రశ్నలు స్పష్టమవుతాయి.',
    ),
    p(
      'Questions about finding a job|Interviews, promotions and changes at work|Comparing employment and self-employment|Business partnerships and responsibilities|Concerns about income and expenses|How career-related houses are read together',
      'ఉద్యోగ అన్వేషణపై ప్రశ్నలు|ఇంటర్వ్యూలు, పదోన్నతులు, ఉద్యోగంలో మార్పులు|ఉద్యోగం, స్వయం ఉపాధి మధ్య ఎంపిక|వ్యాపార భాగస్వామ్యం, బాధ్యతలు|ఆదాయం, ఖర్చుల గురించి ఆందోళనలు|వృత్తికి సంబంధించిన భావాల సమగ్ర పరిశీలన',
    ),
    p('List the alternatives you are weighing.', 'మీరు పరిశీలిస్తున్న అవకాశాల జాబితా తెచ్చుకోండి.'),
    p('Will the reading predict a job offer?', 'ఉద్యోగం ఎప్పుడు వస్తుందో తెలుస్తుందా?'),
    p(
      'An offer cannot be promised. Use the discussion alongside training, applications and practical advice.',
      'ఉద్యోగానికి హామీ ఇవ్వలేం. శిక్షణ, దరఖాస్తులు, నిపుణుల సూచనలకు తోడుగా ఈ చర్చను ఉపయోగించుకోండి.',
    ),
    [5, 0],
  ),
  service(
    'business',
    p('Business Astrology', 'వ్యాపార జ్యోతిష్యం'),
    p(
      'Discuss a new venture, a business partnership or a change in direction. Bring your birth details and the dates you are considering.',
      'కొత్త వ్యాపారం, భాగస్వామ్యం లేదా వ్యాపార మార్పుల గురించి చర్చించండి. మీ జన్మ వివరాలు, మీరు ఆలోచిస్తున్న తేదీలు తీసుకురండి.',
    ),
    p(
      'A business reading considers the seventh house of partnerships and the tenth house of work. You can ask about choosing a partner or planning a launch.',
      'భాగస్వామ్యాన్ని సూచించే సప్తమ భావాన్ని, వృత్తికి సంబంధించిన దశమ భావాన్ని ముహూర్త సంప్రదాయాలతో కలిపి పరిశీలించవచ్చు.',
    ),
    p(
      'Launch plans|Roles and partners|Timing preferences',
      'ప్రారంభ ప్రణాళిక|భాగస్వాముల పాత్రలు|అనువైన సమయాలు',
    ),
    p(
      'Describe the venture without sharing confidential records.',
      'రహస్య పత్రాలు పంచుకోకుండా వ్యాపారం గురించి చెప్పండి.',
    ),
    p('Should I sign a contract based on a reading?', 'జాతకం ఆధారంగా ఒప్పందం చేసుకోవాలా?'),
    p(
      'Have contracts reviewed by a qualified professional and assess commercial risks independently.',
      'అర్హులైన నిపుణులతో ఒప్పందం పరిశీలించుకొని వ్యాపార నష్టభయాన్ని స్వతంత్రంగా అంచనా వేయండి.',
    ),
    [7, 10],
  ),
  service(
    'family',
    p('Family Astrology', 'కుటుంబ జ్యోతిష్యం'),
    p(
      'Discuss family responsibilities, tensions at home or a move. A family astrology consultation starts with the question you want to address.',
      'కుటుంబ బాధ్యతలు, ఇంట్లో మనస్పర్థలు లేదా నివాస మార్పు గురించి చర్చించండి. మీకు ముఖ్యమైన ప్రశ్నతో సంప్రదింపు ప్రారంభమవుతుంది.',
    ),
    p(
      'The second and fourth houses are associated with family life and home. These themes can prompt reflection on how different generations share responsibilities.',
      'ద్వితీయ, చతుర్థ భావాలకు కుటుంబం, ఇంటితో సంబంధం ఉందని భావిస్తారు. తరాల మధ్య బాధ్యతల పంపకం గురించి ఆలోచించవచ్చు.',
    ),
    p('Household transitions|Shared duties|Family customs', 'ఇంట్లో మార్పులు|ఉమ్మడి బాధ్యతలు|కుటుంబ ఆచారాలు'),
    p('Consider which responsibilities are changing for you.', 'మీ బాధ్యతల్లో వస్తున్న మార్పులను గుర్తించండి.'),
    p('Must the whole family attend?', 'కుటుంబమంతా రావాలా?'),
    p(
      'You can begin with your perspective. Discuss who will attend when arranging the meeting.',
      'మీ దృక్కోణంతో ప్రారంభించవచ్చు. ఎవరెవరు వస్తారో సమయం నిర్ణయించేటప్పుడు చర్చించండి.',
    ),
    [3, 9],
  ),
  service(
    'financial',
    p('Financial Astrology', 'ఆర్థిక జ్యోతిష్యం'),
    p(
      'Explore how traditional astrology describes attitudes to money, spending and saving. This consultation does not provide investment advice.',
      'డబ్బు, ఖర్చులు, పొదుపు విషయంలో మీ ధోరణిని సంప్రదాయ జ్యోతిష్యం ఎలా వివరిస్తుందో తెలుసుకోండి. ఇందులో పెట్టుబడి సలహాలు ఇవ్వరు.',
    ),
    p(
      'Traditionally, the second house represents accumulated resources and the eleventh relates to gains. Treat these as prompts for reflection only.',
      'ద్వితీయ భావం కూడబెట్టిన సంపదను, ఏకాదశ భావం లాభాలను సూచిస్తాయని సంప్రదాయం. వీటిని ఆలోచనకు మాత్రమే ఉపయోగించండి.',
    ),
    p('Habits|Personal priorities|Shared responsibilities', 'అలవాట్లు|వ్యక్తిగత ప్రాధాన్యాలు|ఉమ్మడి బాధ్యతలు'),
    p(
      'Leave account numbers and financial documents at home.',
      'ఖాతా సంఖ్యలు, ఆర్థిక పత్రాలు తీసుకురావద్దు.',
    ),
    p('Can this guide investments?', 'పెట్టుబడులకు ఇది సలహా ఇస్తుందా?'),
    p(
      'No. Consult a regulated financial adviser for investment decisions. Returns cannot be predicted here.',
      'లేదు. పెట్టుబడులకు గుర్తింపు పొందిన ఆర్థిక సలహాదారును సంప్రదించండి. రాబడిని ఇక్కడ అంచనా వేయలేం.',
    ),
    [5, 4],
  ),
  service(
    'numerology',
    p('Numerology', 'సంఖ్యా శాస్త్రం'),
    p(
      'A numerology consultation explores the traditional meanings of numbers in your name and birth date. Bring the spelling you normally use.',
      'సంఖ్యా శాస్త్రంలో మీ పేరు, జన్మ తేదీలోని సంఖ్యల సంప్రదాయ అర్థాలను పరిశీలిస్తారు. మీరు వాడే పేరు స్పెల్లింగ్ తీసుకురండి.',
    ),
    p(
      'Number systems assign values to letters or reduce dates to a single digit. Results depend on the alphabet and convention used.',
      'అక్షరాలకు విలువలు కేటాయించడం లేదా తేదీలోని అంకెలను కలిపి ఒక అంకెకు కుదించడం వేర్వేరు పద్ధతులు. లిపి, పద్ధతిని బట్టి ఫలితం మారుతుంది.',
    ),
    p('Date reduction|Name spelling|Number symbolism', 'తేదీ అంకెల మొత్తం|పేరు రాసే విధానం|సంఖ్యల అర్థాలు'),
    p('Note the spellings you actually use.', 'మీరు పేరు రాసే విధానాలను గుర్తుంచుకోండి.'),
    p('Is a name change required?', 'పేరు మార్చుకోవాలా?'),
    p(
      'No. Keep personal, family and legal considerations in mind when choosing a name.',
      'అవసరం లేదు. వ్యక్తిగత, కుటుంబ, చట్టపరమైన అంశాలను పరిగణనలోకి తీసుకోండి.',
    ),
    [0, 13],
  ),
  service(
    'vastu',
    p('Vastu Consultation', 'వాస్తు శాస్త్ర సంప్రదింపులు'),
    p(
      'Bring a site plan or floor plan for a Vastu consultation in Hyderabad. Discuss plot selection, the main entrance, room layout and construction.',
      'హైదరాబాద్‌లో వాస్తు సంప్రదింపుకు స్థలం లేదా ఇంటి ప్లాన్ తీసుకురండి. స్థలం ఎంపిక, ప్రధాన ద్వారం, గదుల అమరిక, నిర్మాణం గురించి చర్చించండి.',
    ),
    p(
      'Vastu traditions use directions and a planning grid to think about entrances, open space and room functions. Local climate and daily use also matter.',
      'వాస్తులో దిక్కులు, వాస్తుపురుష మండలం ఆధారంగా ద్వారాలు, ఖాళీ స్థలం, గదుల ఉపయోగాన్ని పరిశీలిస్తారు. స్థానిక వాతావరణం, రోజువారీ అవసరాలూ ముఖ్యం.',
    ),
    p(
      'Plot orientation and directions|Entrances and the approach to your home|Room placement on an existing floor plan|Kitchen and prayer spaces|Questions before building or renovating|Simple adjustments within your existing layout',
      'స్థలం, దిక్కుల పరిశీలన|ఇంటి ప్రవేశ మార్గం, ప్రధాన ద్వారం|అందుబాటులో ఉన్న ప్లాన్‌లో గదుల అమరిక|వంటగది, పూజా స్థలం|నిర్మాణం లేదా మార్పులకు ముందు సందేహాలు|ప్రస్తుత అమరికలో సాధ్యమైన చిన్న మార్పులు',
    ),
    p(
      'Bring a simple floor sketch with north marked. Omit address details.',
      'ఉత్తర దిక్కు చూపే ఇంటి నమూనా చాలు. చిరునామా అవసరం లేదు.',
    ),
    p('Should I make structural changes?', 'నిర్మాణంలో మార్పులు చేయాలా?'),
    p(
      'Consult a licensed architect or engineer before any change involving safety or structure.',
      'నిర్మాణం, భద్రతకు సంబంధించిన మార్పులకు ముందు అర్హత గల ఆర్కిటెక్ట్ లేదా ఇంజనీర్\u200cను సంప్రదించండి.',
    ),
    [10, 6],
  ),
  service(
    'muhurtham',
    p('Muhurtham Selection', 'ముహూర్త నిర్ణయం'),
    p(
      'Choose a muhurtham for a wedding, housewarming or new venture. Share the event location, preferred dates and family requirements.',
      'వివాహం, గృహప్రవేశం లేదా వ్యాపార ప్రారంభానికి ముహూర్తం నిర్ణయించేందుకు కార్యక్రమ స్థలం, అనువైన తేదీలు, కుటుంబ అవసరాలు తెలియజేయండి.',
    ),
    p(
      'A Muhurtham is a time chosen for a particular rite. Local sunrise, Tithi, Nakshatra and family custom all shape the choice.',
      'ఒక నిర్దిష్ట కార్యానికి ఎంచుకునే సమయమే ముహూర్తం. స్థానిక సూర్యోదయం, తిథి, నక్షత్రం, కుటుంబ ఆచారం అన్నీ పరిగణనలోకి వస్తాయి.',
    ),
    p('Ceremony type|Event location|Possible dates', 'కార్యక్రమం|వేదిక ఉన్న ఊరు|వీలైన తేదీలు'),
    p(
      'Share the event location, possible dates and any restrictions at the venue.',
      'నగరం, వీలైన తేదీలు, వేదిక సమయాలు తెలియజేయండి.',
    ),
    p('Does the event city matter?', 'కార్యక్రమం జరిగే ఊరు ముఖ్యమా?'),
    p(
      'Yes. Sunrise varies by place, so share the actual event location before comparing times.',
      'అవును. సూర్యోదయం ప్రదేశాన్ని బట్టి మారుతుంది. సమయాలు పోల్చే ముందు ఊరు చెప్పండి.',
    ),
    [2, 9],
  ),
  service(
    'graha-dosha',
    p('Graha Dosha Nivarana', 'గ్రహ దోష నివారణ'),
    p(
      'Graha Dosha Nivarana guidance explains a planetary combination in your chart and the traditional prayers or rituals associated with it.',
      'గ్రహ దోష నివారణ సంప్రదింపులో మీ జాతకంలోని గ్రహ యోగం, దానికి సంబంధించిన సంప్రదాయ ప్రార్థనలు, పూజలను వివరిస్తారు.',
    ),
    p(
      'Different lineages interpret the same placement differently. A reading can examine how a rule is applied and when exceptions are considered.',
      'ఒకే గ్రహ స్థానాన్ని వేర్వేరు సంప్రదాయాల్లో వేర్వేరుగా అర్థం చేసుకుంటారు. నియమం ఎలా వర్తిస్తుంది, మినహాయింపులు ఏమిటి అని చర్చించవచ్చు.',
    ),
    p(
      'Which planetary placement raised your concern|How the whole chart affects its meaning|Traditional reasons for suggesting a remedy|Navagraha prayers and their significance|Remedies that fit your family’s customs|Which practices are optional and what they involve',
      'మీ సందేహానికి కారణమైన గ్రహ స్థానం|సమగ్ర జాతక పరిశీలనలో దాని అర్థం|పరిహారం సూచించడానికి సంప్రదాయ కారణాలు|నవగ్రహ ప్రార్థనల ప్రాధాన్యం|మీ కుటుంబ ఆచారాలకు అనువైన పరిహారాలు|ఐచ్ఛిక పద్ధతులు, వాటికి అవసరమైన ఏర్పాట్లు',
    ),
    p(
      'Bring the chart or term you have questions about.',
      'మీకు సందేహం ఉన్న జాతకం లేదా పదం వివరాలు తెచ్చుకోండి.',
    ),
    p('Does a Dosha mean harm is certain?', 'దోషం ఉంటే హాని తప్పదా?'),
    p(
      'No single placement determines your future. Take time to ask questions without fear or pressure.',
      'ఒక గ్రహ స్థానం మీ భవిష్యత్తును నిర్ణయించదు. భయం, ఒత్తిడి లేకుండా ప్రశ్నలు అడగండి.',
    ),
    [1, 12],
  ),
  service(
    'spiritual-remedies',
    p('Spiritual Pujas & Remedies', 'ఆధ్యాత్మిక పూజలు మరియు దోష పరిహార సూచనలు'),
    p(
      'Discuss the purpose of a puja, homam or daily prayer and how to prepare according to your family’s spiritual tradition.',
      'పూజ, హోమం లేదా నిత్య ప్రార్థన ఉద్దేశం, మీ కుటుంబ సంప్రదాయం ప్రకారం ఎలా సిద్ధం కావాలో తెలుసుకోండి.',
    ),
    p(
      'Prayer, charity and quiet reflection have different meanings across households. You can discuss their significance and decide what feels appropriate.',
      'ప్రార్థన, దానం, ధ్యానానికి కుటుంబ సంప్రదాయాన్ని బట్టి వేర్వేరు అర్థాలుంటాయి. వాటి ప్రాధాన్యం తెలుసుకొని మీకు అనువైనది నిర్ణయించుకోండి.',
    ),
    p(
      'The purpose of a suggested puja|How family traditions shape a practice|Prayers and simple devotional routines|Customary offerings and charity|What to prepare for a temple visit|Choosing optional practices that fit your circumstances',
      'సూచించిన పూజ ఉద్దేశం|పూజా విధానంలో కుటుంబ సంప్రదాయాల పాత్ర|ప్రార్థనలు, రోజువారీ పూజలు|సంప్రదాయ సమర్పణలు, దానధర్మాలు|ఆలయ దర్శనానికి అవసరమైన ఏర్పాట్లు|మీ పరిస్థితికి సరిపోయే ఆచారాల ఎంపిక',
    ),
    p('Mention any customs you already follow.', 'మీరు పాటిస్తున్న ఆచారాలు చెప్పండి.'),
    p('Are remedies compulsory?', 'పరిహారాలు తప్పనిసరా?'),
    p(
      'They are optional spiritual practices. They cannot replace medical treatment or guarantee a result.',
      'అవి పూర్తిగా మీ ఇష్టం. వైద్య చికిత్సకు ప్రత్యామ్నాయం కావు. ఫలితానికి హామీ లేదు.',
    ),
    [11, 0],
  ),
  service(
    'personal-horoscope',
    p('Personalised Horoscope Reading', 'వ్యక్తిగత జాతక పరిశీలన'),
    p(
      'A personal horoscope reading uses your birth date, time and place to explore a specific question about relationships, work or a life change.',
      'వ్యక్తిగత జాతక పరిశీలనలో మీ పుట్టిన తేదీ, సమయం, స్థలం ఆధారంగా సంబంధాలు, వృత్తి లేదా జీవితంలో మార్పు గురించి చర్చిస్తారు.',
    ),
    p(
      'A personal reading can compare transits with the birth chart and the traditional sequence of planetary periods called Dashas.',
      'వ్యక్తిగత జాతకంలో గోచారాన్ని జన్మ కుండలితో, గ్రహ దశల క్రమంతో పోల్చి చూస్తారు.',
    ),
    p('Personal themes|Transits|Plans for the year', 'వ్యక్తిగత అంశాలు|గోచారం|ఏడాది ప్రణాళికలు'),
    p(
      'Pick a period or a change you would like to discuss.',
      'మీరు చర్చించాలనుకునే కాలం లేదా మార్పును ఎంచుకోండి.',
    ),
    p('Is this the same as a daily horoscope?', 'ఇది రోజువారీ రాశి ఫలాల వంటిదేనా?'),
    p(
      'A general column addresses everyone under one sign. A personal reading considers your birth details and situation.',
      'సాధారణ రాశి ఫలాలు ఒక రాశి వారందరికీ వర్తించేలా రాస్తారు. వ్యక్తిగత పరిశీలనలో మీ జన్మ వివరాలు, పరిస్థితి పరిగణనలోకి తీసుకుంటారు.',
    ),
    [1, 4],
  ),
  service(
    'palmistry',
    p('Palmistry', 'హస్త సాముద్రికం'),
    p(
      'Palmistry, or Hasta Samudrikam, examines the lines and shape of both hands. You can request an in-person reading without an exact birth time.',
      'హస్త సాముద్రికంలో రెండు అరచేతుల రేఖలు, ఆకారాన్ని పరిశీలిస్తారు. పుట్టిన సమయం కచ్చితంగా తెలియకపోయినా ప్రత్యక్షంగా సంప్రదించవచ్చు.',
    ),
    p(
      'A reading considers both hands, including the shape of the palm, the mounts and the lines. You can ask how the different features are interpreted together.',
      'అరచేతి ఆకారం, పర్వతాలు, రేఖలను రెండు చేతుల్లో పరిశీలిస్తారు. వాటిని కలిపి ఎలా అర్థం చేసుకుంటారో అడగవచ్చు.',
    ),
    p(
      'The shape of the palm and fingers|Differences between the two palms|Traditional readings of the heart line|The head line and approaches to decisions|The fate line and questions about work|How the lines and mounts are read together',
      'అరచేతి ఆకారం, వేళ్ల అమరిక|రెండు అరచేతుల్లో కనిపించే తేడాలు|హృదయ రేఖకు సంప్రదాయ వివరణ|బుద్ధి రేఖ, నిర్ణయాలు తీసుకునే విధానం|భాగ్య రేఖ, వృత్తిపై ప్రశ్నలు|రేఖలు, పర్వతాల సమగ్ర పరిశీలన',
    ),
    p('You can show your hands during the visit.', 'సంప్రదింపులో మీ అరచేతులు చూపించవచ్చు.'),
    p('Do I need my birth chart?', 'జాతకం అవసరమా?'),
    p('No. You can request a palm reading on its own.', 'లేదు. కేవలం హస్త సాముద్రికం కోసం కూడా రావచ్చు.'),
    [0, 1],
  ),
  service(
    'thumb-impression',
    p('Thumb Impression Astrology', 'బొటనవేలి ముద్ర ఆధారిత జ్యోతిష్యం'),
    p(
      'Thumb impression astrology examines ridge patterns on the thumb. Ask about an in-person reading in Miyapur if your birth time is uncertain.',
      'బొటనవేలి ముద్ర జ్యోతిష్యంలో వేలిపై రేఖల అమరికను పరిశీలిస్తారు. జన్మ సమయం తెలియకపోయినా మియాపూర్‌లో ప్రత్యక్షంగా సంప్రదించవచ్చు.',
    ),
    p(
      'The practitioner examines the thumb in person and explains the patterns according to tradition. Keep your fingerprints private when making an appointment.',
      'ప్రత్యక్షంగా బొటనవేలిని పరిశీలించి ఆకృతులకు సంప్రదాయ వివరణ ఇస్తారు. బుకింగ్ కోసం వేలిముద్రలు పంపకండి.',
    ),
    p(
      'How the thumb is examined in person|Recognising the main ridge pattern|Loops and whorls in traditional readings|How a thumb reading differs from palmistry|Options when your birth time is uncertain|Questions you would like to explore in the reading',
      'ప్రత్యక్షంగా బొటనవేలిని పరిశీలించే విధానం|ముద్రలో ప్రధాన రేఖల ఆకృతి|సంప్రదాయ పద్ధతుల్లో వలయాలు, సుడులు|హస్త సాముద్రికంతో తేడాలు|జన్మ సమయం తెలియనప్పుడు అందుబాటులో ఉన్న మార్గాలు|పరిశీలనలో చర్చించాలనుకునే మీ ప్రశ్నలు',
    ),
    p('Please do not send a fingerprint online.', 'వేలిముద్రను ఆన్‌లైన్‌లో పంపకండి.'),
    p('Do I need to upload a thumb impression?', 'బొటనవేలి ముద్రను పంపాలా?'),
    p(
      'No. Only share your preferred appointment details.',
      'లేదు. అనువైన సమయం, సంప్రదింపు వివరాలు మాత్రమే పంపండి.',
    ),
    [0, 1],
  ),
  service(
    'childbirth',
    p('Childbirth & Family Planning Astrology', 'సంతాన సంబంధిత జ్యోతిష్య పరిశీలన'),
    p(
      'Discuss the traditional meaning of Santhana Yogam in a birth chart and your questions about starting a family. This is a spiritual consultation.',
      'జన్మ జాతకంలో సంతాన యోగం సంప్రదాయ అర్థం, కుటుంబ ప్రణాళిక గురించి మీ ప్రశ్నలు చర్చించండి. ఇది ఆధ్యాత్మిక సంప్రదింపు.',
    ),
    p(
      'This is a spiritual conversation about family life. Please consult a qualified medical professional for fertility or pregnancy concerns.',
      'ఇది కుటుంబ జీవితం గురించి ఆధ్యాత్మిక చర్చ. సంతానోత్పత్తి లేదా గర్భధారణకు సంబంధించిన సమస్యలకు అర్హత కలిగిన వైద్యులను సంప్రదించండి.',
    ),
    p(
      'Your questions about starting a family|The traditional meaning of Santhana Yogam|The fifth house in a birth chart|The role of Jupiter in traditional interpretations|Family customs and optional prayers|Ways to approach family expectations together',
      'సంతానం గురించి మీ సందేహాలు|సంతాన యోగానికి సంప్రదాయ అర్థం|జాతకంలో పంచమ భావం|సంప్రదాయ పరిశీలనలో గురు గ్రహ పాత్ర|కుటుంబ ఆచారాలు, ఐచ్ఛిక ప్రార్థనలు|కుటుంబ అంచనాల గురించి కలిసి మాట్లాడే మార్గాలు',
    ),
    p('No medical records are needed.', 'వైద్య నివేదికలు అవసరం లేదు.'),
    p('Can a reading confirm pregnancy?', 'జాతకంతో గర్భధారణను నిర్ధారించవచ్చా?'),
    p('No. Only a medical test can confirm pregnancy.', 'లేదు. వైద్య పరీక్ష ద్వారానే నిర్ధారించవచ్చు.'),
    [0, 1],
  ),
  service(
    'dosha-analysis',
    p(
      'Kuja, Kala Sarpa, Rahu–Ketu & Pitru Dosha Analysis',
      'కుజ, కాలసర్ప, రాహు-కేతు మరియు పితృ దోషాల పరిశీలన',
    ),
    p(
      'A dosha analysis examines Kuja, Kala Sarpa, Rahu–Ketu and Pitru Dosha in the context of the full birth chart. Bring any earlier reading.',
      'కుజ, కాలసర్ప, రాహు–కేతు, పితృ దోషాల గురించి పూర్తి జన్మ జాతకం ఆధారంగా పరిశీలిస్తారు. పాత జాతక విశ్లేషణ ఉంటే తీసుకురండి.',
    ),
    p(
      'If you have heard a particular Dosha mentioned, bring the chart so you can discuss the interpretation and any exceptions.',
      'ఒక దోషం గురించి విన్నట్లయితే మీ జాతకంతో రండి. దాని వివరణ, మినహాయింపుల గురించి చర్చించవచ్చు.',
    ),
    p(
      'Kuja Dosha in marriage discussions|How Kala Sarpa combinations are identified|Rahu and Ketu in opposite houses|Traditional interpretations of Pitru Dosha|Exceptions and differences between traditions|What the rest of the chart adds to the reading',
      'వివాహ పరిశీలనలో కుజ దోషం|కాలసర్ప యోగాన్ని గుర్తించే విధానం|ఎదురెదురు భావాల్లో రాహు కేతువులు|పితృ దోషానికి సంప్రదాయ వివరణలు|మినహాయింపులు, సంప్రదాయాల మధ్య తేడాలు|మిగిలిన జాతకంతో కలిపి పరిశీలించే విధానం',
    ),
    p('Bring your existing chart if available.', 'ఉంటే మీ జాతకం తీసుకురండి.'),
    p('Is a remedy always required?', 'ప్రతి దోషానికీ పరిహారం అవసరమా?'),
    p(
      'No. You can ask for an explanation alone and decide whether any practice suits you.',
      'లేదు. కేవలం వివరణ తెలుసుకుని, మీకు అనువైన పద్ధతిని మీరు ఎంచుకోవచ్చు.',
    ),
    [0, 1],
  ),
  service(
    'black-magic',
    p('Black Magic & Negative Energy Guidance', 'బ్లాక్ మ్యాజిక్ – చేతబడులు, క్షుద్ర ప్రయోగాల భయం'),
    p(
      'Worried about black magic, evil eye, sudden business hurdles or constant unrest at home? Get traditional horoscope analysis and puja remedies.',
      'చేతబడి భయం, కుటుంబంలో మనశ్శాంతి లోపం, వ్యాపార ఆటంకాలు, దిష్టి దోషాలపై సంప్రదాయ జాతక పరిశీలన, పూజా పరిహార సూచనలు.',
    ),
    p(
      'Fear of negative influences, drishti or unexplained disturbances at home and work can cause deep distress. A calm Vedic chart review examines planetary periods and suggests traditional protective prayers.',
      'ఎవరో చేతబడి చేశారేమోనన్న భయం, ఇంట్లో మనశ్శాంతి లేకపోవడం, దిష్టి దోషాల ఆందోళన కలిగినప్పుడు సంప్రదాయ జ్యోతిష్య పద్ధతుల్లో జాతక పరిశీలన మరియు పూజా పరిహార సూచనలు అందిస్తాం.',
    ),
    p(
      'Fear that someone may have cast black magic or negative influences|Frequent family problems and loss of peace of mind|Unexpected obstacles arising in business or work|Repeated arguments and misunderstandings at home|Worry about evil eye (drishti) or unseen doshas|Traditional Vedic horoscope review and puja remedy guidance',
      'ఎవరో చేతబడి చేశారేమోనని భయం|కుటుంబంలో తరచుగా మనశ్శాంతి లేకుండా సమస్యలు|వ్యాపారంలో అనుకోని ఆటంకాలు|ఇంట్లో తరచుగా గొడవలు, మనస్పర్థలు|దిష్టి, దోషాలు ఉన్నాయేమోనని ఆందోళన|సంప్రదాయ జ్యోతిష్య పద్ధతుల్లో జాతక పరిశీలన, పూజా పరిహార సూచనలు',
    ),
    p(
      'Bring your birth details and share the family or home concerns you are facing.',
      'జన్మ వివరాలతో పాటు ఇంట్లో లేదా వ్యాపారంలో ఎదురవుతున్న సమస్యలు చెప్పండి.',
    ),
    p(
      'How does Vedic astrology address fear of black magic or evil eye?',
      'చేతబడి లేదా దిష్టి భయం ఉన్నప్పుడు జ్యోతిష్యంలో ఏం చూస్తారు?',
    ),
    p(
      'We examine planetary transits, dashas and doshas in your birth chart and guide you with calm, traditional prayers and optional pujas.',
      'జన్మ జాతకంలోని గ్రహ దశలు, గోచారాన్ని పరిశీలించి మనశ్శాంతి కోసం సంప్రదాయ ప్రార్థనలు, ఐచ్ఛిక పూజా పరిహారాలు సూచిస్తాం.',
    ),
    [12, 11],
  ),
  service(
    'vehicle-accidents',
    p('Vehicle Accidents & Travel Safety', 'తరచుగా వాహన ప్రమాదాలు – భద్రత'),
    p(
      'Facing frequent vehicle accidents in the family, unexpected trouble while driving or fear on the road? Review your chart for peace of mind and remedies.',
      'కుటుంబంలో తరచుగా వాహన ప్రమాదాలు, వాహనం నడిపేటప్పుడు అనుకోని ఇబ్బందులు, ఆందోళనపై జాతక పరిశీలన, పూజా పరిహార సూచనలు.',
    ),
    p(
      'Repeated road mishaps or anxiety while driving often prompt families to check Mars, Rahu and Ketu placements along with the fourth house and Vahana Puja traditions.',
      'మీ కుటుంబంలో తరచుగా వాహన ప్రమాదాలు జరుగుతున్నా, వాహనం నడిపేటప్పుడు అనుకోని ఇబ్బందులు ఎదురవుతున్నా జాతకంలో గ్రహ స్థితి, దశలను పరిశీలించి సంప్రదాయ పరిహారాలు సూచిస్తాం.',
    ),
    p(
      'Frequent vehicle accidents occurring in the family|Unexpected troubles or close calls while driving|Mental worry and fear of road accidents|Reviewing Mars, Rahu–Ketu and fourth-house placements|Checking Dasha transits before long journeys or buying a vehicle|Traditional Vahana Puja and protective prayer guidance',
      'కుటుంబంలో తరచుగా వాహన ప్రమాదాలు జరగడం|వాహనం నడిపేటప్పుడు అనుకోని ఇబ్బందులు|ప్రమాదాల భయంతో మానసిక ఆందోళన|జాతకంలో కుజ, రాహు–కేతు, చతుర్థ భావ స్థితి|కొత్త వాహనం కొనుగోలు లేదా ప్రయాణాలకు శుభ సమయం|సంప్రదాయ వాహన పూజ మరియు శాంతి పరిహార సూచనలు',
    ),
    p(
      'Bring birth details for the person driving or the vehicle purchase date if available.',
      'వాహనం నడిపే వారి జన్మ వివరాలు లేదా వాహనం కొన్న తేదీ ఉంటే తీసుకురండి.',
    ),
    p(
      'Can a horoscope reading guide us on Vahana Puja or travel timing?',
      'వాహన పూజ లేదా ప్రయాణ సమయాల గురించి జాతకం ద్వారా తెలుసుకోవచ్చా?',
    ),
    p(
      'Yes. We review relevant planetary periods and suggest traditional Vahana Puja practices alongside careful, alert driving.',
      'అవును. గ్రహ దశలను పరిశీలించి వాహన పూజ, శుభ సమయాల గురించి సూచిస్తాం. జాగ్రత్తగా వాహనం నడపడం ఎల్లప్పుడూ ముఖ్యం.',
    ),
    [11, 10],
  ),
  service(
    'real-estate',
    p('Real Estate Problems & Vastu', 'రియల్ ఎస్టేట్ సమస్యలు మరియు వాస్తు'),
    p(
      'Facing real estate losses, stalled land deals, unsold plots or registration hurdles? Get horoscope, Vastu and muhurtham guidance for growth.',
      'రియల్ ఎస్టేట్ నష్టాలు, చివరి నిమిషంలో ఆగే భూమి ఒప్పందాలు, ప్లాట్ల అమ్మకాల ఆటంకాలపై జాతకం, వాస్తు, ముహూర్త సూచనలు.',
    ),
    p(
      'When finalized property deals fall through, buyers back out at the last moment, or registration and construction face repeated delays, a combined review of your birth chart, land Vastu and auspicious Muhurtham helps clarify next steps.',
      'రియల్ ఎస్టేట్ వ్యాపారంలో నష్టాలు, కుదిరిన ఒప్పందాలు చివరి నిమిషంలో ఆగిపోవడం, అమ్మకాలు, రిజిస్ట్రేషన్ ఆటంకాలు ఎదురైనప్పుడు వ్యాపారాభివృద్ధి కోసం జాతక పరిశీలన, వాస్తు మరియు సంప్రదాయ పూజా పరిహార సూచనలు అందిస్తాం.',
    ),
    p(
      'Losses in your real estate or property business|Finalized land deals stalling at the last minute|Plots and land not selling as expected|Buyers stepping back at the final stage|Obstacles in buying, selling or land registration|Vastu and auspicious Muhurtham to begin construction and grow',
      'రియల్ ఎస్టేట్ వ్యాపారంలో నష్టాలు|కుదిరిన భూమి ఒప్పందాలు చివరి నిమిషంలో ఆగిపోవడం|ప్లాట్లు, భూములు అమ్మకాలు జరగకపోవడం|కొనుగోలుదారులు చివరి సమయంలో వెనక్కి వెళ్లడం|భూమి కొనుగోలు, అమ్మకం, రిజిస్ట్రేషన్ ఆటంకాలు|నిర్మాణ పనులకు వాస్తు, శుభ ముహూర్తం మరియు వ్యాపారాభివృద్ధి సూచనలు',
    ),
    p(
      'Bring your birth details and any plot layout, direction notes or target dates.',
      'మీ జన్మ వివరాలతో పాటు స్థలం ప్లాన్, దిశలు లేదా అనుకున్న తేదీలు తీసుకురండి.',
    ),
    p(
      'Should I check both my birth chart and plot Vastu for real estate?',
      'రియల్ ఎస్టేట్ విషయంలో జాతకం, వాస్తు రెండూ చూడాలా?',
    ),
    p(
      'Yes. Checking your chart alongside plot directions, registration timing and Muhurtham gives a clear view of both business timing and property layout.',
      'అవును. జాతక దశలతో పాటు స్థలం వాస్తు, రిజిస్ట్రేషన్, నిర్మాణ ముహూర్తాలను కలిపి పరిశీలించడం ఉపయోగకరంగా ఉంటుంది.',
    ),
    [5, 9],
  ),
]
export type Service = (typeof services)[number]

export const featuredSlugs = [
  'vedic-astrology',
  'palmistry',
  'thumb-impression',
  'marriage-compatibility',
  'childbirth',
  'career',
  'vastu',
  'dosha-analysis',
  'spiritual-remedies',
  'graha-dosha',
] as const
