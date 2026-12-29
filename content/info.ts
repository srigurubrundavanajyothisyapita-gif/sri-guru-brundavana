import { pair as p } from '@/lib/business'
import { ui } from './ui'
export const legal = {
  privacy: [
    [
      p('Enquiries and WhatsApp', 'సందేశాలు, వాట్సాప్'),
      p(
        'Your browser creates a WhatsApp link with the details you enter. The link may remain in your browser history. WhatsApp processes it under its own privacy terms. Sri Guru Brundavana Jyothishya Peetham receives your enquiry when you send the message in WhatsApp. Please leave out sensitive information.',
        'మీరు ఇచ్చిన వివరాలతో మీ బ్రౌజర్\u200cలో వాట్సాప్ లింకు తయారవుతుంది. ఆ లింకు బ్రౌజర్ చరిత్రలో ఉండవచ్చు. వాట్సాప్ గోప్యతా విధానం వర్తిస్తుంది. మీరు వాట్సాప్\u200cలో సందేశం పంపినప్పుడే శ్రీ గురు బృందావన జ్యోతిష్య పీఠానికి చేరుతుంది. సున్నితమైన వివరాలు పంపకండి.',
      ),
    ],
    [
      p('Birth data and preferences', 'జన్మ వివరాలు, ప్రాధాన్యాలు'),
      p(
        'The site has no enquiry database and does not save birth details. Hosting providers may keep standard request logs, including IP addresses, for security.',
        'ఈ వెబ్\u200cసైట్\u200cలో మీ అభ్యర్థనలు లేదా జన్మ వివరాలు నిల్వ చేయము. భద్రత కోసం హోస్టింగ్ సంస్థ ఐపీ చిరునామా వంటి వివరాలను నమోదు చేయవచ్చు.',
      ),
    ],
    [
      p('Embedded map', 'గూగుల్ మ్యాప్స్'),
      p(
        'When the footer map loads, your browser connects to Google Maps. Google receives your IP address and browser information and may use cookies under its privacy policy.',
        'మ్యాప్ తెరుచుకున్నప్పుడు మీ బ్రౌజర్ గూగుల్ మ్యాప్స్\u200cకు అనుసంధానమవుతుంది. గూగుల్\u200cకు మీ ఐపీ చిరునామా, బ్రౌజర్ వివరాలు అందుతాయి. గూగుల్ గోప్యతా విధానం ప్రకారం కుకీలు వాడవచ్చు.',
      ),
    ],
    [
      p('Your choices', 'మీ ఎంపికలు'),
      p(
        'Maps, phone and sharing links open separate services. Contact us by phone or WhatsApp with questions about a message you sent or to request correction or deletion.',
        'మ్యాప్, ఫోన్, షేరింగ్ లింకులు ఇతర సేవలను తెరుస్తాయి. పంపిన సందేశాన్ని సవరించడానికి లేదా తొలగించమని కోరడానికి ఫోన్ లేదా వాట్సాప్ ద్వారా సంప్రదించండి.',
      ),
    ],
  ],
  terms: [
    [p('Appointments', 'సంప్రదింపు సమయం'), ui.confirm],
    [
      p('Before visiting', 'వచ్చే ముందు'),
      p(
        'Confirm your appointment and directions with us before your visit. Sending an enquiry does not reserve a time or take a payment. Only share information you have permission to use.',
        'వచ్చే ముందు సమయం, దారి నిర్ధారించుకోండి. సందేశం పంపినంత మాత్రాన సమయం ఖరారు కాదు, చెల్లింపు జరగదు. మీకు అనుమతి ఉన్న వివరాలనే పంచుకోండి.',
      ),
    ],
    [
      p('Using the website', 'వెబ్\u200cసైట్ వినియోగం'),
      p(
        'Use this information for personal reflection. Check important calculations independently. You are responsible for your choices. External services have their own terms.',
        'వ్యక్తిగత అవగాహన కోసం ఈ సమాచారం వాడండి. ముఖ్యమైన గణనలను విడిగా సరిచూసుకోండి. మీ నిర్ణయాలకు మీరే బాధ్యులు. ఇతర సేవలకు వాటి నిబంధనలు వర్తిస్తాయి.',
      ),
    ],
  ],
}
