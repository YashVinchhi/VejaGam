export type EmergencyCategory =
  | "medical"
  | "safety"
  | "utilities"
  | "women-child"
  | "agriculture"
  | "governance";

export interface EmergencyContact {
  id: string;
  number: string;
  dialHref: string;
  category: EmergencyCategory;
  name: { gu: string; en: string };
  agency: { gu: string; en: string };
  description: { gu: string; en: string };
  availability: { gu: string; en: string };
  verificationSource: { gu: string; en: string };
  isTollFree: boolean;
}

export const emergencyCategories: Array<{
  id: EmergencyCategory | "all";
  label: { gu: string; en: string };
}> = [
  { id: "all", label: { gu: "બધી સેવાઓ", en: "All Contacts" } },
  { id: "medical", label: { gu: "આરોગ્ય અને એમ્બ્યુલન્સ", en: "Medical & Ambulance" } },
  { id: "safety", label: { gu: "પોલીસ, ફાયર અને આપત્તિ", en: "Police, Fire & Disaster" } },
  { id: "women-child", label: { gu: "મહિલા, બાળ અને વડીલ", en: "Women, Child & Elder" } },
  { id: "agriculture", label: { gu: "ખેતી અને પશુપાલન", en: "Farmers & Livestock" } },
  { id: "utilities", label: { gu: "વીજળી અને સાયબર સુરક્ષા", en: "Power & Cyber Safety" } },
  { id: "governance", label: { gu: "ફરિયાદ અને તકેદારી", en: "Governance & Vigilance" } },
];

export const emergencyContacts: EmergencyContact[] = [
  {
    id: "emg-112",
    number: "112",
    dialHref: "tel:112",
    category: "safety",
    name: {
      gu: "રાષ્ટ્રીય કટોકટી સહાય (ERSS)",
      en: "National Emergency Helpline (ERSS)",
    },
    agency: {
      gu: "ગૃહ મંત્રાલય / ગુજરાત પોલીસ",
      en: "Ministry of Home Affairs / Gujarat Police",
    },
    description: {
      gu: "પોલીસ, ફાયર, તબીબી અને મહિલા સુરક્ષા માટે એકીકૃત ૨૪x૭ કટોકટી નંબર.",
      en: "Unified 24x7 pan-India emergency response for police, fire, and medical distress.",
    },
    availability: { gu: "૨૪x૭ • નિઃશુલ્ક", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ રાષ્ટ્રીય કટોકટી સેવા (ERSS)",
      en: "Verified Statutory ERSS Shortcode",
    },
    isTollFree: true,
  },
  {
    id: "emg-108",
    number: "108",
    dialHref: "tel:108",
    category: "medical",
    name: {
      gu: "૧૦૮ ઈમરજન્સી એમ્બ્યુલન્સ",
      en: "108 Emergency Ambulance",
    },
    agency: {
      gu: "GVK EMRI ગુજરાત (આરોગ્ય અને પરિવાર કલ્યાણ વિભાગ)",
      en: "GVK EMRI Gujarat (Dept. of Health & Family Welfare)",
    },
    description: {
      gu: "અકસ્માત, ગંભીર બીમારી, પ્રસૂતિ અથવા તાત્કાલિક હોસ્પિટલ ખસેડવા માટે એમ્બ્યુલન્સ સેવા.",
      en: "Rapid ambulance dispatch for medical emergencies, trauma, and maternal transport.",
    },
    availability: { gu: "૨૪x૭ • નિઃશુલ્ક", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ ગુજરાત આરોગ્ય સેવા",
      en: "Verified Gujarat State Health Service",
    },
    isTollFree: true,
  },
  {
    id: "emg-100",
    number: "100",
    dialHref: "tel:100",
    category: "safety",
    name: {
      gu: "પોલીસ કંટ્રોલ રૂમ",
      en: "Police Control Room",
    },
    agency: {
      gu: "ગુજરાત પોલીસ (રાજકોટ ગ્રામ્ય)",
      en: "Gujarat Police (Rajkot Rural)",
    },
    description: {
      gu: "કાયદો અને વ્યવસ્થા, ચોરી, અકસ્માત કે તાત્કાલિક પોલીસ સહાય માટે.",
      en: "Direct police control room for law-and-order incidents, theft, or urgent assistance.",
    },
    availability: { gu: "૨૪x૭ • નિઃશુલ્ક", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ ગુજરાત પોલીસ નંબર",
      en: "Verified Police Emergency Code",
    },
    isTollFree: true,
  },
  {
    id: "emg-101",
    number: "101",
    dialHref: "tel:101",
    category: "safety",
    name: {
      gu: "ફાયર બ્રિગેડ અને બચાવ",
      en: "Fire Brigade & Rescue",
    },
    agency: {
      gu: "રાજકોટ ફાયર એન્ડ ઈમરજન્સી સર્વિસીઝ",
      en: "Fire & Emergency Services",
    },
    description: {
      gu: "ખેતર, ઘર કે વીજ ટ્રાન્સફોર્મરમાં આગ લાગવાની ઘટનામાં તાત્કાલિક બચાવ મદદ.",
      en: "Immediate fire suppression and rescue response for residential or farm fires.",
    },
    availability: { gu: "૨૪x૭ • નિઃશુલ્ક", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ રાષ્ટ્રીય ફાયર હેલ્પલાઇન",
      en: "Verified National Fire Shortcode",
    },
    isTollFree: true,
  },
  {
    id: "emg-1077",
    number: "1077",
    dialHref: "tel:1077",
    category: "safety",
    name: {
      gu: "જિલ્લા આપત્તિ નિયંત્રણ કક્ષ (રાજકોટ)",
      en: "District Disaster Control Room (Rajkot)",
    },
    agency: {
      gu: "જિલ્લા કલેક્ટર કચેરી / GSDMA",
      en: "District Collectorate / GSDMA",
    },
    description: {
      gu: "ભારે વરસાદ, પૂર, વાવાઝોડું કે કુદરતી આપત્તિ સમયે જિલ્લા સ્તરીય રાહત સંપર્ક.",
      en: "District emergency operations center for floods, cyclones, and heavy monsoon alerts.",
    },
    availability: { gu: "૨૪x૭ • નિઃશુલ્ક", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ GSDMA જિલ્લા હેલ્પલાઇન",
      en: "Verified GSDMA District Control Code",
    },
    isTollFree: true,
  },
  {
    id: "emg-181",
    number: "181",
    dialHref: "tel:181",
    category: "women-child",
    name: {
      gu: "૧૮૧ અભયમ મહિલા હેલ્પલાઇન",
      en: "181 Abhayam Women Helpline",
    },
    agency: {
      gu: "મહિલા અને બાળ વિકાસ વિભાગ, ગુજરાત",
      en: "Dept. of Women & Child Development, Gujarat",
    },
    description: {
      gu: "ઘરેલું હિંસા, સતામણી કે મુશ્કેલીમાં રહેલી મહિલાઓને કાઉન્સેલિંગ અને રેસ્ક્યૂ વાન મદદ.",
      en: "24x7 confidential counseling, legal guidance, and mobile rescue support for women in distress.",
    },
    availability: { gu: "૨૪x૭ • નિઃશુલ્ક", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ ગુજરાત સરકાર અભયમ સેવા",
      en: "Verified Gujarat State Abhayam Helpline",
    },
    isTollFree: true,
  },
  {
    id: "emg-1098",
    number: "1098",
    dialHref: "tel:1098",
    category: "women-child",
    name: {
      gu: "ચાઇલ્ડલાઇન ૧૦૯૮",
      en: "CHILDLINE 1098",
    },
    agency: {
      gu: "મહિલા અને બાળ વિકાસ મંત્રાલય",
      en: "Ministry of Women & Child Development",
    },
    description: {
      gu: "બાળ સુરક્ષા, ગુમ થયેલા બાળકો અથવા સંકટમાં રહેલા બાળકોની તાત્કાલિક મદદ માટે.",
      en: "Emergency outreach and care assistance for children in need of protection.",
    },
    availability: { gu: "૨૪x૭ • નિઃશુલ્ક", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ રાષ્ટ્રીય બાળ હેલ્પલાઇન",
      en: "Verified National Child Helpline",
    },
    isTollFree: true,
  },
  {
    id: "emg-14567",
    number: "14567",
    dialHref: "tel:14567",
    category: "women-child",
    name: {
      gu: "એલ્ડર લાઇન (વરિષ્ઠ નાગરિક હેલ્પલાઇન)",
      en: "Elder Line (Senior Citizen Helpline)",
    },
    agency: {
      gu: "સામાજિક ન્યાય અને અધિકારીતા મંત્રાલય",
      en: "Ministry of Social Justice & Empowerment",
    },
    description: {
      gu: "વૃદ્ધ નાગરિકો માટે પેન્શન માહિતી, આરોગ્ય માર્ગદર્શન અને કાનૂની સહાય.",
      en: "Dedicated support for senior citizens on pensions, healthcare guidance, and elder care.",
    },
    availability: { gu: "સવારે ૮:૦૦ થી રાત્રે ૮:૦૦ • નિઃશુલ્ક", en: "8 AM – 8 PM • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ રાષ્ટ્રીય વરિષ્ઠ હેલ્પલાઇન",
      en: "Verified National Elder Line",
    },
    isTollFree: true,
  },
  {
    id: "emg-1962",
    number: "1962",
    dialHref: "tel:1962",
    category: "agriculture",
    name: {
      gu: "૧૯૬૨ કરુણા પશુ એમ્બ્યુલન્સ",
      en: "1962 Karuna Mobile Veterinary Helpline",
    },
    agency: {
      gu: "ગુજરાત પશુપાલન વિભાગ",
      en: "Gujarat Animal Husbandry Department",
    },
    description: {
      gu: "ગીર ગાય, ભેંસ અને અન્ય પશુઓ માટે ગામમાં ઘરઆંગણે કટોકટી પશુ ચિકિત્સા સેવા.",
      en: "Doorstep emergency veterinary care and mobile dispensary for dairy cattle and livestock.",
    },
    availability: { gu: "નિયત કલાકો / કટોકટી • નિઃશુલ્ક", en: "Daily Field Hours • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ ગુજરાત પશુપાલન હેલ્પલાઇન",
      en: "Verified Gujarat Animal Husbandry Helpline",
    },
    isTollFree: true,
  },
  {
    id: "emg-1551",
    number: "1551",
    dialHref: "tel:1551",
    category: "agriculture",
    name: {
      gu: "કિસાન કૉલ સેન્ટર",
      en: "Kisan Call Center",
    },
    agency: {
      gu: "કૃષિ અને ખેડૂત કલ્યાણ મંત્રાલય",
      en: "Ministry of Agriculture & Farmers Welfare",
    },
    description: {
      gu: "કપાસ, મગફળી, રોગ-જીવાત નિયંત્રણ અને પાક વીમા અંગે ગુજરાતીમાં નિષ્ણાત સલાહ.",
      en: "Agricultural advisory in Gujarati for crop pests, irrigation, soil health, and seeds.",
    },
    availability: { gu: "સવારે ૬:૦૦ થી રાત્રે ૧૦:૦૦ • નિઃશુલ્ક", en: "6 AM – 10 PM • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ કેન્દ્રીય કૃષિ હેલ્પલાઇન",
      en: "Verified National Farmer Advisory",
    },
    isTollFree: true,
  },
  {
    id: "emg-19122",
    number: "19122",
    dialHref: "tel:19122",
    category: "utilities",
    name: {
      gu: "PGVCL વીજ ફોલ્ટ અને ફરિયાદ હેલ્પલાઇન",
      en: "PGVCL Electricity Fault Helpline",
    },
    agency: {
      gu: "પશ્ચિમ ગુજરાત વીજ કંપની લિમિટેડ (PGVCL)",
      en: "Paschim Gujarat Vij Company Ltd. (PGVCL)",
    },
    description: {
      gu: "ખેતીવાડી કે ઘરગથ્થુ વીજ પુરવઠો બંધ થવો, તૂટેલા વાયર કે ટ્રાન્સફોર્મર ફોલ્ટ નોંધાવવા માટે.",
      en: "Report power outages, snapped conductors, and transformer faults across Rajkot circle.",
    },
    availability: { gu: "૨૪x૭ • ટોલ-ફ્રી", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ PGVCL ગ્રાહક સેવા નંબર",
      en: "Verified PGVCL Fault Center",
    },
    isTollFree: true,
  },
  {
    id: "emg-1930",
    number: "1930",
    dialHref: "tel:1930",
    category: "utilities",
    name: {
      gu: "સાયબર ક્રાઇમ અને ઓનલાઇન છેતરપિંડી હેલ્પલાઇન",
      en: "National Cyber Crime Helpline",
    },
    agency: {
      gu: "I4C / ગૃહ મંત્રાલય",
      en: "Indian Cyber Crime Coordination Centre (MHA)",
    },
    description: {
      gu: "UPI, બેંક OTP કે મોબાઇલ દ્વારા થતી નાણાકીય છેતરપિંડીની તાત્કાલિક જાણ કરવા માટે.",
      en: "Immediate reporting of UPI, banking, or digital payment fraud to freeze disputed transfers.",
    },
    availability: { gu: "૨૪x૭ • નિઃશુલ્ક", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ MHA સાયબર સુરક્ષા નંબર",
      en: "Verified MHA Cyber Helpline",
    },
    isTollFree: true,
  },
  {
    id: "emg-1076",
    number: "1076",
    dialHref: "tel:1076",
    category: "governance",
    name: {
      gu: "ગુજરાત મુખ્યમંત્રી હેલ્પલાઇન (SWAGAT)",
      en: "Gujarat CM Helpline (SWAGAT Desk)",
    },
    agency: {
      gu: "ગુજરાત સરકાર",
      en: "Government of Gujarat",
    },
    description: {
      gu: "પંચાયત કે તાલુકા સ્તરે અટવાયેલી જાહેર ફરિયાદોની રાજ્ય સ્તરે નોંધણી અને ફોલો-અપ માટે.",
      en: "State-level grievance escalation and status follow-up when local issues remain unresolved.",
    },
    availability: { gu: "સોમ–શનિ • નિઃશુલ્ક", en: "Mon–Sat • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ ગુજરાત રાજ્ય હેલ્પલાઇન",
      en: "Verified Gujarat State Helpline",
    },
    isTollFree: true,
  },
  {
    id: "emg-1064",
    number: "1064",
    dialHref: "tel:1064",
    category: "governance",
    name: {
      gu: "લાંચ રૂશ્વત વિરોધી બ્યુરો (ACB ગુજરાત)",
      en: "Anti-Corruption Bureau (ACB Gujarat)",
    },
    agency: {
      gu: "ગુજરાત તકેદારી અને ACB",
      en: "Gujarat Anti-Corruption Bureau",
    },
    description: {
      gu: "સરકારી કામકાજ કે પ્રમાણપત્ર માટે ગેરકાયદેસર લાંચની માંગણી અંગે ગુપ્ત ફરિયાદ કરવા માટે.",
      en: "Confidential helpline to report bribery or illegal demands for public services.",
    },
    availability: { gu: "૨૪x૭ • નિઃશુલ્ક", en: "24x7 • Toll-Free" },
    verificationSource: {
      gu: "ચકાસાયેલ ACB ગુજરાત હેલ્પલાઇન",
      en: "Verified ACB Gujarat Toll-Free",
    },
    isTollFree: true,
  },
];
