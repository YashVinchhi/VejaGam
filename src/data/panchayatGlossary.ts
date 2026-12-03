export type GlossaryCategory =
  | "governance"
  | "land-revenue"
  | "grievance-digital"
  | "compliance";

export interface GlossaryTerm {
  id: string;
  category: GlossaryCategory;
  term: { gu: string; en: string };
  transliteration?: string;
  shortTag: { gu: string; en: string };
  definition: { gu: string; en: string };
  example: { gu: string; en: string };
  relatedPath?: { label: { gu: string; en: string }; to: string };
}

export const glossaryCategories: Array<{
  id: GlossaryCategory | "all";
  label: { gu: string; en: string };
}> = [
  { id: "all", label: { gu: "તમામ શબ્દો", en: "All Terms" } },
  { id: "governance", label: { gu: "પંચાયત વહીવટ", en: "Panchayat Governance" } },
  { id: "land-revenue", label: { gu: "જમીન અને મહેસૂલ", en: "Land & Revenue" } },
  { id: "grievance-digital", label: { gu: "ફરિયાદ અને ડિજિટલ સેવા", en: "Grievance & Digital" } },
  { id: "compliance", label: { gu: "કાયદા અને ઓડિટ", en: "Law & Accountability" } },
];

export const panchayatGlossary: GlossaryTerm[] = [
  {
    id: "term-gram-sabha",
    category: "governance",
    term: { gu: "ગ્રામ સભા", en: "Gram Sabha" },
    transliteration: "Gram Sabha",
    shortTag: { gu: "લોકશાહી સભા", en: "Village Assembly" },
    definition: {
      gu: "ગામની મતદાર યાદીમાં નોંધાયેલા તમામ પુખ્ત નાગરિકોની બનેલી સર્વોચ્ચ ગ્રામીણ સભા, જે વિકાસ કામો, બજેટ અને યોજનાકીય લાભાર્થી યાદીઓને મંજૂરી આપે છે.",
      en: "The constitutional village assembly comprising all registered adult voters of the Gram Panchayat, responsible for approving development works, budgets, and beneficiary lists.",
    },
    example: {
      gu: "સ્મશાન નવીનીકરણ કે ચેકડેમ ઊંડો કરવા જેવા કામો માટે ગ્રામ સભાનો ઠરાવ પસાર થાય છે.",
      en: "Works like smashan renovation or checkdam deepening require formal Gram Sabha approval.",
    },
    relatedPath: {
      label: { gu: "પંચાયત પરિચય જુઓ", en: "View Village Governance" },
      to: "/village",
    },
  },
  {
    id: "term-sarpanch",
    category: "governance",
    term: { gu: "સરપંચ અને વોર્ડ સભ્યો", en: "Sarpanch & Ward Members" },
    transliteration: "Sarpanch",
    shortTag: { gu: "ચૂંટાયેલા પ્રતિનિધિ", en: "Elected Leadership" },
    definition: {
      gu: "ગ્રામજનો દ્વારા સીધા ચૂંટાયેલા ગ્રામ પંચાયતના વડા (સરપંચ) અને વોર્ડ પ્રતિનિધિઓ, જેઓ ગામના વિકાસ અને નાગરિક સુવિધાઓની દેખરેખ રાખે છે.",
      en: "The elected head of the Gram Panchayat (Sarpanch) and ward representatives overseeing village amenities, resolutions, and community needs.",
    },
    example: {
      gu: "પાણી સમિતિ અને સ્ટ્રીટ લાઇટ જેવા સ્થાનિક કામોનું સંકલન સરપંચ અને વોર્ડ સભ્યો કરે છે.",
      en: "The Sarpanch and ward members coordinate local street light and water distribution decisions.",
    },
  },
  {
    id: "term-talati",
    category: "governance",
    term: { gu: "તલાટી-કમ-મંત્રી", en: "Talati-cum-Mantri" },
    transliteration: "Talati-cum-Mantri",
    shortTag: { gu: "વહીવટી સચિવ", en: "Panchayat Secretary" },
    definition: {
      gu: "ગ્રામ પંચાયતના નિયુક્ત સરકારી વહીવટી અધિકારી, જેઓ જન્મ-મરણ નોંધણી, વેરા વસૂલાત, ઠરાવ નોંધ અને મહેસૂલ/પંચાયત દસ્તાવેજો સંભાળે છે.",
      en: "The appointed government administrative secretary of the Gram Panchayat who maintains birth/death registers, tax receipts, resolution books, and RTI records.",
    },
    example: {
      gu: "વેજાગામ પંચાયતના RTI હેઠળના જાહેર માહિતી અધિકારી (PIO) તલાટી-કમ-મંત્રી હોય છે.",
      en: "The Talati-cum-Mantri serves as the designated Public Information Officer (PIO) for RTI queries.",
    },
    relatedPath: {
      label: { gu: "RTI અને અધિકારપત્ર", en: "View RTI & Charter" },
      to: "/about#rti",
    },
  },
  {
    id: "term-tdo",
    category: "governance",
    term: { gu: "તાલુકા વિકાસ અધિકારી (TDO)", en: "Taluka Development Officer (TDO)" },
    transliteration: "TDO",
    shortTag: { gu: "તાલુકા અધિકારી", en: "Block Officer" },
    definition: {
      gu: "તાલુકા પંચાયતના વહીવટી વડા, જેઓ તાલુકાની તમામ ગ્રામ પંચાયતોના વિકાસ ભંડોળ, ઇજનેરી અંદાજ અને પ્રથમ અપીલ (RTI FAA) સંભાળે છે.",
      en: "The chief administrative officer at the Taluka Panchayat level overseeing village grants, technical engineering sanctions, and RTI First Appeals.",
    },
    example: {
      gu: "તાલુકા ઇજનેરની સ્થળ તપાસ અને મોટા કામોની ટેકનિકલ મંજૂરી TDO કચેરી દ્વારા થાય છે.",
      en: "Technical inspections and funding sanctions above village thresholds are routed through the TDO.",
    },
  },
  {
    id: "term-tharav",
    category: "governance",
    term: { gu: "પંચાયત ઠરાવ (Tharav)", en: "Panchayat Resolution (Tharav)" },
    transliteration: "Tharav",
    shortTag: { gu: "સત્તાવાર નિર્ણય", en: "Official Minute" },
    definition: {
      gu: "ગ્રામ પંચાયત કે ગ્રામ સભાની બેઠકમાં બહુમતી અથવા સર્વાનુમતે લેવાયેલો અને ઠરાવ પુસ્તિકામાં નંબર સાથે નોંધાયેલો સત્તાવાર નિર્ણય.",
      en: "A formal recorded decision adopted in a Gram Panchayat or Gram Sabha meeting with a reference number in the official resolution register.",
    },
    example: {
      gu: "જેમ કે ઠરાવ નં. VP-RES/2026/088 દ્વારા સ્મશાન નવીનીકરણને અગ્રતા પ્રોજેક્ટ તરીકે મંજૂરી.",
      en: "For example, Resolution VP-RES/2026/088 formally endorsing smashan renovation as a priority project.",
    },
  },
  {
    id: "term-7-12",
    category: "land-revenue",
    term: { gu: "૭/૧૨ અને ૮-અ ઉતારા (E-Dhara)", en: "7/12 Utara & 8A Extract (E-Dhara)" },
    transliteration: "Saat-Baara / Aath-A",
    shortTag: { gu: "જમીન રેકોર્ડ", en: "Land Record" },
    definition: {
      gu: "ગુજરાત મહેસૂલ વિભાગનો સત્તાવાર જમીન દસ્તાવેજ: '૭/૧૨' માં સર્વે નંબર, માલિકનું નામ, ક્ષેત્રફળ અને પાકની વિગત હોય છે; '૮-અ' માં ખાતેદારની કુલ જમીનનો સારાંશ હોય છે.",
      en: "Official Gujarat revenue land records: Form 7/12 shows survey number, ownership, area, and crop details; Form 8A summarizes all holdings under a single Khatedar account.",
    },
    example: {
      gu: "PM-KISAN, i-Khedut સબસિડી અને પાક ધિરાણ માટે ૭/૧૨ અને ૮-અ ઉતારા જરૂરી હોય છે.",
      en: "Both 7/12 and 8A extracts are required for PM-KISAN, i-Khedut subsidies, and crop loans.",
    },
  },
  {
    id: "term-gauchar",
    category: "land-revenue",
    term: { gu: "ગૌચર જમીન", en: "Gauchar (Village Pasture Land)" },
    transliteration: "Gauchar",
    shortTag: { gu: "સામુદાયિક ચરાણ", en: "Community Commons" },
    definition: {
      gu: "ગામના પશુધન (ગાયો, ભેંસો, બકરીઓ) ના ચરાણ માટે મહેસૂલ રેકોર્ડમાં અનામત રાખવામાં આવેલી જાહેર સામુદાયિક જમીન.",
      en: "Public common grazing land reserved in village revenue records specifically for village cattle and livestock.",
    },
    example: {
      gu: "ગૌચર જમીન પર દબાણ દૂર કરવું અને ઘાસચારાનું રક્ષણ કરવું પંચાયતની મહત્વની જવાબદારી છે.",
      en: "Protecting Gauchar land from encroachment is essential for Vejagam's dairy households.",
    },
  },
  {
    id: "term-swagat",
    category: "grievance-digital",
    term: { gu: "SWAGAT (સ્વાગત પોર્ટલ)", en: "SWAGAT Grievance Redressal" },
    transliteration: "SWAGAT",
    shortTag: { gu: "રાજ્ય ફરિયાદ મંચ", en: "State Redressal" },
    definition: {
      gu: "ગુજરાત સરકારનો 'State Wide Attention on Grievances by Application of Technology' કાર્યક્રમ, જ્યાં નાગરિકોની અટવાયેલી અરજીઓ તાલુકા, જિલ્લા અને રાજ્ય સ્તરે સમીક્ષા માટે મૂકાય છે.",
      en: "Gujarat's 'State Wide Attention on Grievances by Application of Technology' platform enabling escalation of unresolved citizen petitions to Taluka, District, or State levels.",
    },
    example: {
      gu: "વેજાગામ પોર્ટલ પરથી કોઈપણ સમસ્યા માટે સીધી ગુજરાતી SWAGAT અરજી તૈયાર કરી શકાય છે.",
      en: "You can auto-generate a Gujarati SWAGAT petition directly from any case detail page.",
    },
    relatedPath: {
      label: { gu: "સમસ્યાઓ જુઓ", en: "Open Problems List" },
      to: "/problems",
    },
  },
  {
    id: "term-vce",
    category: "grievance-digital",
    term: { gu: "e-Gram કેન્દ્ર અને VCE", en: "e-Gram Center & VCE" },
    transliteration: "VCE (Village Computer Entrepreneur)",
    shortTag: { gu: "ગામ ડિજિટલ કેન્દ્ર", en: "Village Digital Desk" },
    definition: {
      gu: "ગ્રામ પંચાયત ભવનમાં કાર્યરત ડિજિટલ સેવા કેન્દ્ર જ્યાં તાલીમબદ્ધ VCE દ્વારા ૭/૧૨ ઉતારા, આવક/જાતિ અરજી અને i-Khedut ફોર્મ ભરી આપવામાં આવે છે.",
      en: "The digital service counter at the Gram Panchayat Bhavan where the Village Computer Entrepreneur assists citizens with land extracts, certificates, and online scheme forms.",
    },
    example: {
      gu: "જે ખેડૂતો પાસે સ્માર્ટફોન ન હોય તેઓ e-Gram કેન્દ્ર પરથી યોજનાની ઓનલાઇન અરજી કરાવી શકે છે.",
      en: "Citizens without smartphones can apply for state portals through the village e-Gram VCE.",
    },
  },
  {
    id: "term-digital-sathi",
    category: "grievance-digital",
    term: { gu: "ડિજિટલ સાથી", en: "Digital Sathi" },
    transliteration: "Digital Sathi",
    shortTag: { gu: "સ્થાનિક સ્વયંસેવક", en: "Trained Village Youth" },
    definition: {
      gu: "ગામના પ્રશિક્ષિત યુવાનો કે જેઓ પંચાયતના સહયોગથી નાગરિકોની સમસ્યાઓના ફોટો પુરાવા, GPS નોંધણી અને પોર્ટલ અપડેટ્સમાં મદદ કરે છે.",
      en: "Trained local village youth authorized to assist residents in capturing photo evidence, verifying field conditions, and updating portal progress logs.",
    },
    example: {
      gu: "ફોન ન ધરાવતા વડીલોની સમસ્યાઓ ડિજિટલ સાથીની મદદથી પોર્ટલ પર નોંધી શકાય છે.",
      en: "Elders without mobile access can seek help from a Digital Sathi to log evidence.",
    },
  },
  {
    id: "term-dpr",
    category: "compliance",
    term: { gu: "DPR (વિગતવાર પ્રોજેક્ટ રિપોર્ટ)", en: "DPR (Detailed Project Report)" },
    transliteration: "DPR",
    shortTag: { gu: "પ્રોજેક્ટ અંદાજપત્ર", en: "Engineering Blueprint" },
    definition: {
      gu: "કોઈપણ મૂડીગત વિકાસ કામ (જેમ કે ચેકડેમ, શેડ, RO પ્લાન્ટ) માટે તાંત્રિક માપ, ખર્ચનું બ્રેકઅપ, સમયમર્યાદા અને લાભાર્થીઓની વિગત દર્શાવતો સત્તાવાર અહેવાલ.",
      en: "A formal technical and financial blueprint detailing scope, itemized cost estimates, engineering measurements, and timelines for capital works.",
    },
    example: {
      gu: "CSR ભાગીદારો 'વેજાગામને મદદ કરો' પેજ પર દરેક અગ્રતા પ્રોજેક્ટનો DPR સારાંશ જોઈ શકે છે.",
      en: "CSR partners can inspect priority project packs on the Help Vejagam page.",
    },
    relatedPath: {
      label: { gu: "પ્રોજેક્ટ્સ જુઓ", en: "View Priority Projects" },
      to: "/help#projects",
    },
  },
  {
    id: "term-charter",
    category: "compliance",
    term: { gu: "નાગરિક અધિકારપત્ર", en: "Citizen's Charter (Nagrik Adhikarpatra)" },
    transliteration: "Nagrik Adhikarpatra",
    shortTag: { gu: "સેવા ગેરંટી", en: "Service SLA" },
    definition: {
      gu: "પંચાયત દ્વારા નાગરિકોને આપવામાં આવતી સેવાઓ (દા.ત. જન્મ પ્રમાણપત્ર, પાણી સમારકામ) માટે નક્કી કરેલી મહત્તમ સમયમર્યાદા અને જરૂરી પુરાવાઓનું જાહેરપત્ર.",
      en: "A public commitment listing guaranteed turnaround times (SLAs) and required proofs for routine Gram Panchayat services.",
    },
    example: {
      gu: "અધિકારપત્ર મુજબ જન્મ/મરણ પ્રમાણપત્ર ૩ કામકાજના દિવસોમાં આપવાની ખાતરી હોય છે.",
      en: "Under the charter, birth and death certificates carry a 3-working-day SLA target.",
    },
    relatedPath: {
      label: { gu: "અધિકારપત્ર વાંચો", en: "Open Citizen's Charter" },
      to: "/about#charter",
    },
  },
  {
    id: "term-csr",
    category: "compliance",
    term: { gu: "CSR (સેક્શન ૧૩૫ ભાગીદારી)", en: "CSR (Companies Act Section 135)" },
    transliteration: "Corporate Social Responsibility",
    shortTag: { gu: "સંસ્થાકીય સહયોગ", en: "Social Audit & Grant" },
    definition: {
      gu: "કંપની અધિનિયમ ૨૦૧૩ ની કલમ ૧૩૫ હેઠળ કંપનીઓ દ્વારા ગ્રામીણ પાણી, શિક્ષણ, આરોગ્ય અને સ્વચ્છતા પ્રોજેક્ટ્સમાં પારદર્શક ઓડિટ સાથે અપાતું વિકાસ ભંડોળ.",
      en: "Statutory Corporate Social Responsibility funding under Section 135 of the Companies Act for audited rural infrastructure, education, water, and health works.",
    },
    example: {
      gu: "વેજાગામમાં સ્મશાન શેડ કે સ્માર્ટ આંગણવાડી જેવા કામો માટે સંસ્થાકીય CSR ભાગીદારી થઈ શકે છે.",
      en: "Institutional partners can submit a CSR inquiry on the Help page for verified village projects.",
    },
    relatedPath: {
      label: { gu: "CSR ફોર્મ ખોલો", en: "Open CSR Gateway" },
      to: "/help#csr-inquiry-section",
    },
  },
  {
    id: "term-dpdp",
    category: "compliance",
    term: { gu: "DPDP એક્ટ ૨૦૨૩ અને GIGW 3.0", en: "DPDP Act 2023 & GIGW 3.0" },
    transliteration: "Digital Governance Standards",
    shortTag: { gu: "ડેટા સુરક્ષા અને સુગમતા", en: "Privacy & Accessibility" },
    definition: {
      gu: "DPDP એક્ટ ૨૦૨૩ નાગરિકોના અંગત ફોન/ડેટાની ગોપનીયતાનું રક્ષણ કરે છે, જ્યારે GIGW 3.0 સરકારી વેબસાઇટને દિવ્યાંગો અને સ્ક્રીન રીડર માટે સુલભ બનાવે છે.",
      en: "India's Digital Personal Data Protection Act 2023 safeguards citizen privacy, while GIGW 3.0 sets national accessibility and transparency standards for public portals.",
    },
    example: {
      gu: "પોર્ટલ પર ફરિયાદીનો મોબાઇલ નંબર ક્યારેય જાહેરમાં દેખાતો નથી અને અક્ષર કદ વધારવાની સુવિધા ઉપલબ્ધ છે.",
      en: "Reporter phone numbers stay hidden from public logs and font-scaling is available across every page.",
    },
    relatedPath: {
      label: { gu: "સુગમ્યતા અને નીતિઓ", en: "View Policies" },
      to: "/about#privacy",
    },
  },
];
