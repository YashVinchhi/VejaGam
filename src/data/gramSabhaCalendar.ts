export type CivicEventType = "gram-sabha" | "seasonal-drive";

export interface CivicCalendarEntry {
  id: string;
  type: CivicEventType;
  quarterOrWindow: { gu: string; en: string };
  statutoryDate: { gu: string; en: string };
  title: { gu: string; en: string };
  venue: { gu: string; en: string };
  agendaFocus: { gu: string; en: string };
  citizenAction: { gu: string; en: string };
}

export const gramSabhaCalendar: CivicCalendarEntry[] = [
  {
    id: "civic-jan26",
    type: "gram-sabha",
    quarterOrWindow: { gu: "ત્રિમાસિક ૧ • જાન્યુઆરી", en: "Quarter 1 • January" },
    statutoryDate: { gu: "૨૬ જાન્યુઆરી (પ્રજાસત્તાક દિન)", en: "26 January (Republic Day)" },
    title: {
      gu: "પ્રથમ વૈધાનિક ગ્રામ સભા",
      en: "Q1 Statutory Gram Sabha",
    },
    venue: {
      gu: "વેજાગામ ગ્રામ પંચાયત ભવન ચોક",
      en: "Vejagam Gram Panchayat Bhavan Courtyard",
    },
    agendaFocus: {
      gu: "વાર્ષિક વિકાસ આયોજન (GPDP), PMAY-G લાભાર્થી યાદી ચકાસણી અને નાણાકીય હિસાબ સમીક્ષા.",
      en: "Gram Panchayat Development Plan (GPDP) priorities, PMAY-G list verification, and annual financial review.",
    },
    citizenAction: {
      gu: "સભાના ૭ દિવસ પહેલા તલાટી કચેરીએ લેખિત એજન્ડા સૂચન નોંધાવી શકાય છે.",
      en: "Submit written agenda proposals at the Talati office at least 7 days before the meeting.",
    },
  },
  {
    id: "civic-may1",
    type: "gram-sabha",
    quarterOrWindow: { gu: "ત્રિમાસિક ૨ • મે", en: "Quarter 2 • May" },
    statutoryDate: { gu: "૧ મે (ગુજરાત સ્થાપના દિન)", en: "1 May (Gujarat Foundation Day)" },
    title: {
      gu: "દ્વિતીય વૈધાનિક ગ્રામ સભા અને ચોમાસા પૂર્વ તૈયારી",
      en: "Q2 Statutory Gram Sabha & Pre-Monsoon Review",
    },
    venue: {
      gu: "વેજાગામ ગ્રામ પંચાયત ભવન ચોક",
      en: "Vejagam Gram Panchayat Bhavan Courtyard",
    },
    agendaFocus: {
      gu: "ચેકડેમ ઊંડા કરવાના કામો, ચોમાસા પહેલા ગટર સફાઈ, સ્મશાન એપ્રોચ રોડ અને પીવાના પાણીની લાઇન ચકાસણી.",
      en: "Checkdam deepening review, pre-monsoon storm drain clearance, smashan path, and water pipeline checks.",
    },
    citizenAction: {
      gu: "વોર્ડના પાણી કે ગટરના ફોટો પુરાવા પોર્ટલ પર નોંધાવી સભામાં રજૂ કરો.",
      en: "Log neighborhood drainage or water issues on the portal beforehand for Gram Sabha discussion.",
    },
  },
  {
    id: "civic-aug15",
    type: "gram-sabha",
    quarterOrWindow: { gu: "ત્રિમાસિક ૩ • ઓગસ્ટ", en: "Quarter 3 • August" },
    statutoryDate: { gu: "૧૫ ઓગસ્ટ (સ્વાતંત્ર્ય દિન)", en: "15 August (Independence Day)" },
    title: {
      gu: "તૃતીય વૈધાનિક ગ્રામ સભા અને સામાજિક ઓડિટ",
      en: "Q3 Statutory Gram Sabha & Social Audit",
    },
    venue: {
      gu: "વેજાગામ પ્રાથમિક શાળા / પંચાયત ચોક",
      en: "Vejagam Primary School / Panchayat Courtyard",
    },
    agendaFocus: {
      gu: "મનરેગા કામોનું સોશિયલ ઓડિટ, શાળા-આંગણવાડી સુવિધા સમીક્ષા અને ચોમાસા પછીના રોડ સમારકામ ઠરાવ.",
      en: "MGNREGA social audit, school and anganwadi facility inspection, and post-monsoon road repair resolutions.",
    },
    citizenAction: {
      gu: "જાહેર લેજર અને ચાલુ કામોની વિગતો તપાસી ખુલ્લા સૂચનો આપો.",
      en: "Review public ledger records and verify completed works during open social audit.",
    },
  },
  {
    id: "civic-oct2",
    type: "gram-sabha",
    quarterOrWindow: { gu: "ત્રિમાસિક ૪ • ઓક્ટોબર", en: "Quarter 4 • October" },
    statutoryDate: { gu: "૨ ઓક્ટોબર (ગાંધી જયંતિ)", en: "2 October (Gandhi Jayanti)" },
    title: {
      gu: "ચતુર્થ વૈધાનિક ગ્રામ સભા અને સ્વચ્છતા અભિયાન",
      en: "Q4 Statutory Gram Sabha & Swachhata Drive",
    },
    venue: {
      gu: "વેજાગામ ગ્રામ પંચાયત ભવન ચોક",
      en: "Vejagam Gram Panchayat Bhavan Courtyard",
    },
    agendaFocus: {
      gu: "આગામી વર્ષના વિકાસ બજેટનો મુસદ્દો, ઘન કચરા વ્યવસ્થાપન અને સોલાર સ્ટ્રીટ લાઇટ આયોજન.",
      en: "Next fiscal year draft budget, solid waste collection plan, and solar street light expansion.",
    },
    citizenAction: {
      gu: "દરેક પરિવારમાંથી ઓછામાં ઓછા એક સભ્યની હાજરીથી કોરમ અને પારદર્શિતા મજબૂત બને છે.",
      en: "Participation from at least one member per household strengthens quorum and accountability.",
    },
  },
  {
    id: "civic-tax-drive",
    type: "seasonal-drive",
    quarterOrWindow: { gu: "વાર્ષિક મહેસૂલ સમયગાળો", en: "Annual Civic Window" },
    statutoryDate: { gu: "એપ્રિલ – માર્ચ (વહેલી વસૂલાત શિબિર)", en: "Annual Property & Water Tax Window" },
    title: {
      gu: "પંચાયત વેરા વસૂલાત અને આકારણી સુધારણા",
      en: "Property Tax Assessment & Receipt Camp",
    },
    venue: {
      gu: "તલાટી-કમ-મંત્રી કચેરી / e-Gram ડેસ્ક",
      en: "Talati-cum-Mantri Office / e-Gram Desk",
    },
    agendaFocus: {
      gu: "ઘરવેરા અને પાણીવેરાની પાકી પહોંચ મેળવવી તેમજ નવા મકાન નોંધણી સુધારા.",
      en: "Issuance of official house and water tax receipts and updating new household assessments.",
    },
    citizenAction: {
      gu: "પહોંચ સુરક્ષિત રાખો — નળ જોડાણ અને આવાસ અરજીમાં તેનો ઉપયોગ થાય છે.",
      en: "Keep paid tax receipts safe as proof for water tap connections and housing schemes.",
    },
  },
  {
    id: "civic-livestock",
    type: "seasonal-drive",
    quarterOrWindow: { gu: "મોસમી પશુ આરોગ્ય", en: "Seasonal Livestock Care" },
    statutoryDate: { gu: "ચોમાસા પૂર્વે અને શિયાળો (તાલુકા શિબિર મુજબ)", en: "Pre-Monsoon & Winter (Per Taluka Notice)" },
    title: {
      gu: "પશુ રસીકરણ અને ડેરી આરોગ્ય શિબિર",
      en: "Cattle Vaccination & Dairy Health Camp",
    },
    venue: {
      gu: "વેજાગામ દૂધ મંડળી ચોક",
      en: "Vejagam Milk Cooperative Courtyard",
    },
    agendaFocus: {
      gu: "ખરવા-મોવાસા (FMD) અને અન્ય મોસમી રોગો સામે ગીર ગાયો અને ભેંસોનું નિઃશુલ્ક રસીકરણ.",
      en: "Preventive FMD and seasonal vaccination drives for Gir cattle and dairy livestock.",
    },
    citizenAction: {
      gu: "ચોક્કસ તારીખ માટે ગ્રામ પંચાયત નોટિસ બોર્ડ અને અપડેટ્સ પેજ તપાસો.",
      en: "Confirm exact camp dates on the Panchayat notice board and Portal Updates page.",
    },
  },
];
