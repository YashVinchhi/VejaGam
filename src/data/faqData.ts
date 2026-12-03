export type FaqCategory =
  | "grievance"
  | "panchayat"
  | "transparency"
  | "support"
  | "portal";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: { gu: string; en: string };
  answer: { gu: string; en: string };
  relatedLink?: { label: { gu: string; en: string }; to: string };
}

export const faqCategories: Array<{
  id: FaqCategory | "all";
  label: { gu: string; en: string };
}> = [
  { id: "all", label: { gu: "બધા પ્રશ્નો", en: "All Topics" } },
  { id: "grievance", label: { gu: "ફરિયાદ અને નિવારણ", en: "Grievances & Tracking" } },
  { id: "panchayat", label: { gu: "ગ્રામ પંચાયત સેવાઓ", en: "Panchayat Services" } },
  { id: "transparency", label: { gu: "પારદર્શિતા અને ગોપનીયતા", en: "Transparency & Privacy" } },
  { id: "support", label: { gu: "સહયોગ અને સ્વયંસેવા", en: "Volunteering & CSR" } },
  { id: "portal", label: { gu: "પોર્ટલ અને ઑફલાઇન ઉપયોગ", en: "Portal & Offline Help" } },
];

export const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    category: "grievance",
    question: {
      gu: "વેજાગામ પોર્ટલ પર નવી સમસ્યા અથવા ફરિયાદ કેવી રીતે નોંધાવવી?",
      en: "How do I report a new village issue or grievance on this portal?",
    },
    answer: {
      gu: "ઉપરના મેનુમાં 'સમસ્યા નોંધાવો' બટન પર ક્લિક કરો. ૫ સરળ પગલાંમાં સમસ્યાનો પ્રકાર પસંદ કરો, ગામનો વિસ્તાર અને ફોટો પુરાવો ઉમેરો, અને સબમિટ કરો. સબમિટ થતાં જ તમને એક ટ્રેકિંગ આઈડી (દા.ત. VJ-...) મળશે.",
      en: "Click 'Report a Problem' in the top bar. Follow the 5-step wizard to select the category, pin the village location, attach photo evidence, and submit. You will immediately receive a unique tracking ID to monitor progress.",
    },
    relatedLink: {
      label: { gu: "સમસ્યા નોંધાવવા જાઓ", en: "Go to Report Wizard" },
      to: "/report",
    },
  },
  {
    id: "faq-2",
    category: "transparency",
    question: {
      gu: "શું હું મારું નામ કે ફોન નંબર જાહેર કર્યા વિના અનામી ફરિયાદ કરી શકું?",
      en: "Can I submit a grievance anonymously without publishing my name or phone number?",
    },
    answer: {
      gu: "હા. DPDP એક્ટ ૨૦૨૩ મુજબ નાગરિકોની વ્યક્તિગત ઓળખ અને સંપર્ક વિગતો જાહેર કેસ લોગમાં પ્રદર્શિત કરવામાં આવતી નથી. તમે અનામી વિકલ્પ પસંદ કરીને પણ સમસ્યા નોંધાવી શકો છો.",
      en: "Yes. In alignment with the Digital Personal Data Protection Act 2023, personal contact details and reporter identities are never published on public grievance cards. You can also choose anonymous submission.",
    },
    relatedLink: {
      label: { gu: "ગોપનીયતા નીતિ વાંચો", en: "Read Privacy Policy" },
      to: "/about#privacy",
    },
  },
  {
    id: "faq-3",
    category: "grievance",
    question: {
      gu: "'હું પણ સહમત છું (+1 Me Too)' બટન શું કામ કરે છે?",
      en: "What does the 'I Also Face This (+1 Me Too)' button do?",
    },
    answer: {
      gu: "જ્યારે એક જ સમસ્યાથી વધુ પરિવારો પ્રભાવિત હોય, ત્યારે '+1 Me Too' દબાવવાથી પંચાયત અને તાલુકા અધિકારીઓને સમસ્યાની તાકીદતા સમજાય છે. દુરુપયોગ અટકાવવા એક બ્રાઉઝર દીઠ એક જ સમર્થન ગણાય છે.",
      en: "Endorsing a case with '+1 Me Too' signals shared household impact to the Gram Panchayat and Taluka officers, helping prioritize urgent works. Each browser can endorse a case once to keep counts fair.",
    },
    relatedLink: {
      label: { gu: "સક્રિય સમસ્યાઓ જુઓ", en: "Browse Open Problems" },
      to: "/problems",
    },
  },
  {
    id: "faq-4",
    category: "grievance",
    question: {
      gu: "ગુજરાત સરકારના SWAGAT પોર્ટલ માટે ગુજરાતી અરજી કેવી રીતે બનાવવી?",
      en: "How can I generate a formal Gujarati SWAGAT application from a reported problem?",
    },
    answer: {
      gu: "કોઈપણ સમસ્યાના વિગત પેજ પર જઈને 'SWAGAT અરજી બનાવો' બટન દબાવો. પોર્ટલ આપમેળે સમસ્યાની વિગતો, સંદર્ભ નંબર અને પ્રભાવિત પરિવારોના આંકડા સાથે તૈયાર અરજીનું ફોર્મેટ બનાવી આપશે, જે તમે કોપી અથવા પ્રિન્ટ કરી શકો છો.",
      en: "Open any problem detail page and click 'Generate SWAGAT Application (Gujarati)'. The portal formats the case details, evidence summary, and affected household count into a ready-to-copy or printable Gujarati petition.",
    },
    relatedLink: {
      label: { gu: "સમસ્યા વિગતો જુઓ", en: "View Cases" },
      to: "/problems",
    },
  },
  {
    id: "faq-5",
    category: "panchayat",
    question: {
      gu: "વેજાગામ ગ્રામ પંચાયત કચેરી (તલાટી-કમ-મંત્રી) નો સમય શું છે?",
      en: "What are the office hours of the Vejagam Gram Panchayat / Talati-cum-Mantri desk?",
    },
    answer: {
      gu: "તલાટી-કમ-મંત્રી કચેરી સોમવાર થી શનિવાર (જાહેર રજાઓ સિવાય), સવારે ૧૦:૦૦ થી સાંજે ૫:૦૦ વાગ્યા સુધી ખુલ્લી રહે છે. જન્મ-મરણ નોંધણી, વેરા પહોંચ અને મિલકત આકારણી માટે આ સમયે મુલાકાત લઈ શકાય છે.",
      en: "The Talati-cum-Mantri office operates Monday to Saturday (excluding public holidays) from 10:00 AM to 5:00 PM for birth/death certificates, property tax receipts, and village records.",
    },
    relatedLink: {
      label: { gu: "નાગરિક અધિકારપત્ર જુઓ", en: "View Citizen's Charter" },
      to: "/about#charter",
    },
  },
  {
    id: "faq-6",
    category: "panchayat",
    question: {
      gu: "નાગરિક અધિકારપત્ર મુજબ અલગ-અલગ સેવાઓ કેટલા દિવસમાં મળવી જોઈએ?",
      en: "What are the guaranteed SLA timelines under the Panchayat Citizen's Charter?",
    },
    answer: {
      gu: "નાગરિક અધિકારપત્ર મુજબ: જન્મ/મરણ પ્રમાણપત્ર ૩ કામકાજના દિવસોમાં, મિલકત વેરા પહોંચ ૨૪ કલાકમાં, પીવાના પાણીની પાઇપલાઇન સમારકામ ૨૪–૪૮ કલાકમાં અને સ્ટ્રીટ લાઇટ/સફાઈ ફરિયાદ ૪૮ કલાકની અંદર ઉકેલવાનો લક્ષ્યાંક છે.",
      en: "Standard charter SLAs target 3 working days for Birth/Death certificates, immediate to 24 hours for property tax receipts, 24–48 hours for drinking water pipeline repairs, and within 48 hours for street light or sanitation grievances.",
    },
    relatedLink: {
      label: { gu: "સમયમર્યાદા કોષ્ટક જુઓ", en: "See SLA Table" },
      to: "/about#charter",
    },
  },
  {
    id: "faq-7",
    category: "transparency",
    question: {
      gu: "શું આ પોર્ટલ દ્વારા સીધું ઓનલાઇન નાણાકીય દાન સ્વીકારવામાં આવે છે?",
      en: "Does this website collect donations or handle project funds directly?",
    },
    answer: {
      gu: "ના. વેજાગામ પોર્ટલ કોઈપણ વ્યક્તિગત ખાતામાં સીધા પૈસા સ્વીકારતું નથી. તમામ CSR અથવા સામુદાયિક મૂડીગત કામો પંચાયત ઠરાવ અને પારદર્શક જાહેર લેજર મુજબ સત્તાવાર અમલીકરણ ભાગીદારો દ્વારા હાથ ધરાય છે.",
      en: "No. The portal never collects money into private accounts. Capital projects are routed strictly through formal Gram Panchayat resolutions, official CSR/NGO MoUs, and tracked in the public Impact Ledger.",
    },
    relatedLink: {
      label: { gu: "પારદર્શિતા લેજર જુઓ", en: "Inspect Public Ledger" },
      to: "/impact",
    },
  },
  {
    id: "faq-8",
    category: "transparency",
    question: {
      gu: "પોર્ટલ પર કોઈ આંકડો કે માહિતી ખોટી જણાય તો સુધારો કેવી રીતે કરાવવો?",
      en: "How can I request a correction if a statistic or record on the site looks inaccurate?",
    },
    answer: {
      gu: "'અમારા વિશે' પેજ પર આવેલું માહિતી સુધારા ફોર્મ ભરો. વિષય, સાચી વિગત અને પુરાવાનો આધાર લખીને મોકલવાથી ૨૪ કલાકમાં ચકાસણી કરીને સુધારો કરવામાં આવે છે.",
      en: "Use the Correction & Feedback Request form on the About page. Specify the topic, page link, and supporting evidence; the moderation team reviews requests against official records within 24 hours.",
    },
    relatedLink: {
      label: { gu: "સુધારા વિનંતી ફોર્મ", en: "Open Correction Form" },
      to: "/about#feedback",
    },
  },
  {
    id: "faq-9",
    category: "support",
    question: {
      gu: "વ્યાવસાયિકો (ડૉક્ટર, એન્જિનિયર, શિક્ષક) અથવા CSR ટીમો કેવી રીતે મદદ કરી શકે?",
      en: "How can professionals, volunteers, or CSR teams partner with Vejagam?",
    },
    answer: {
      gu: "'વેજાગામને મદદ કરો' પેજ પર જઈને તમે સ્વયંસેવક તરીકે તમારું કૌશલ્ય નોંધાવી શકો છો, પ્રાથમિકતા ધરાવતા મૂડીગત પ્રોજેક્ટ્સનો DPR પેક જોઈ શકો છો અથવા સેક્શન ૧૩૫ CSR ભાગીદારી પ્રસ્તાવ મોકલી શકો છો.",
      en: "Visit the 'Help Vejagam' page to pledge professional skills via the Volunteer Modal, review DPR project packs, or submit an institutional Section 135 CSR partnership inquiry.",
    },
    relatedLink: {
      label: { gu: "સહયોગ વિકલ્પો જુઓ", en: "Explore Ways to Help" },
      to: "/help",
    },
  },
  {
    id: "faq-10",
    category: "portal",
    question: {
      gu: "ગામમાં ઇન્ટરનેટ ધીમું હોય કે નેટવર્ક ન હોય ત્યારે પોર્ટલ કામ કરે છે?",
      en: "Does the portal still work when village mobile internet is weak or offline?",
    },
    answer: {
      gu: "હા. પોર્ટલમાં સર્વિસ વર્કર કેશિંગ અને સ્થાનિક ડ્રાફ્ટ ઓટો-સેવ સુવિધા છે. ફરિયાદ ફોર્મ ભરતી વખતે નેટવર્ક જાય તો પણ તમારો ડ્રાફ્ટ બ્રાઉઝરમાં સુરક્ષિત રહે છે.",
      en: "Yes. Cached pages remain accessible offline via the service worker, and the grievance wizard automatically saves your in-progress draft locally in your browser so nothing is lost if signal drops.",
    },
  },
  {
    id: "faq-11",
    category: "portal",
    question: {
      gu: "પોર્ટલ પર ગુજરાતી/અંગ્રેજી ભાષા અને અક્ષરનું કદ કેવી રીતે બદલવું?",
      en: "How do I switch between Gujarati and English or adjust text size for easier reading?",
    },
    answer: {
      gu: "સૌથી ઉપરની નેવી બારમાં જમણી બાજુ 'A- / A / A+' બટનોથી અક્ષરનું કદ બદલી શકાય છે અને પીળા રંગના ભાષા બટનથી તરત ગુજરાતી કે અંગ્રેજી પસંદ કરી શકાય છે. દ્રષ્ટિ સુલભતા માટે હાઇ કોન્ટ્રાસ્ટ અને અવાજ વાંચન (Read Aloud) પણ ઉપલબ્ધ છે.",
      en: "Use the 'A- / A / A+' controls in the top utility bar to scale text size, and click the amber language toggle to switch instantly between Gujarati and English. High-contrast and text-to-speech controls are also built in.",
    },
  },
  {
    id: "faq-12",
    category: "transparency",
    question: {
      gu: "RTI (માહિતી અધિકાર અધિનિયમ ૨૦૦૫) હેઠળ પંચાયતના જાહેર માહિતી અધિકારી કોણ છે?",
      en: "Who are the designated RTI PIO and First Appellate Authority for Vejagam?",
    },
    answer: {
      gu: "વેજાગામ ગ્રામ પંચાયતના જાહેર માહિતી અધિકારી (PIO) તલાટી-કમ-મંત્રીશ્રી છે અને પ્રથમ અપીલ સત્તાધિકારી (FAA) તાલુકા વિકાસ અધિકારીશ્રી (TDO), રાજકોટ તાલુકા પંચાયત કચેરી છે.",
      en: "The Public Information Officer (PIO) is the Talati-cum-Mantri at Vejagam Gram Panchayat Office, and the First Appellate Authority (FAA) is the Taluka Development Officer (TDO), Taluka Panchayat Office, Rajkot.",
    },
    relatedLink: {
      label: { gu: "RTI વિગતો જુઓ", en: "View RTI Disclosures" },
      to: "/about#rti",
    },
  },
];
