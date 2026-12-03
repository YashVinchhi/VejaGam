export interface GuideStep {
  title: { gu: string; en: string };
  detail: { gu: string; en: string };
  tip?: { gu: string; en: string };
}

export interface PortalWorkflowGuide {
  id: string;
  badge: { gu: string; en: string };
  title: { gu: string; en: string };
  summary: { gu: string; en: string };
  estimatedTime: { gu: string; en: string };
  steps: GuideStep[];
  ctaLabel: { gu: string; en: string };
  ctaTo: string;
}

export const portalWorkflowGuides: PortalWorkflowGuide[] = [
  {
    id: "guide-report",
    badge: { gu: "પ્રક્રિયા ૦૧", en: "Workflow 01" },
    title: {
      gu: "નવી સમસ્યા અથવા ફરિયાદ કેવી રીતે નોંધાવવી",
      en: "How to Report a Village Issue with Evidence",
    },
    summary: {
      gu: "ગામના રસ્તા, પીવાનું પાણી, સ્ટ્રીટ લાઇટ કે સ્વચ્છતાની સમસ્યા ૫ સરળ પગલાંમાં નોંધાવો.",
      en: "Log road, water, sanitation, or infrastructure issues in 5 guided steps with photo proof.",
    },
    estimatedTime: { gu: "અંદાજિત સમય: ૨–૩ મિનિટ", en: "Estimated time: 2–3 mins" },
    steps: [
      {
        title: { gu: "સમસ્યાનો પ્રકાર પસંદ કરો", en: "Select Issue Category" },
        detail: {
          gu: "પાણી, સફાઈ, રસ્તા, આરોગ્ય, શિક્ષણ, પરિવહન કે અન્યમાંથી યોગ્ય વિભાગ પસંદ કરો.",
          en: "Pick the category that best matches the issue (water, sanitation, roads, health, etc.).",
        },
      },
      {
        title: { gu: "વિગત અને અસરગ્રસ્ત પરિવારો લખો", en: "Describe Impact & Location" },
        detail: {
          gu: "સમસ્યાનું સ્પષ્ટ વર્ણન, વિસ્તારનું નામ અને અંદાજિત અસરગ્રસ્ત પરિવારોની સંખ્યા દાખલ કરો.",
          en: "Provide a concise summary, village area/landmark, and estimated affected households.",
        },
        tip: {
          gu: "ટિપ: ફોર્મ ભરતી વખતે ઇન્ટરનેટ જાય તો પણ ડ્રાફ્ટ આપમેળે બ્રાઉઝરમાં સેવ થાય છે.",
          en: "Tip: Drafts autosave locally in your browser even if mobile signal drops.",
        },
      },
      {
        title: { gu: "ફોટો પુરાવો અને પિન ઉમેરો", en: "Attach Photo Proof & Map Pin" },
        detail: {
          gu: "સ્થળનો સ્પષ્ટ ફોટો અપલોડ કરો અને નકશા પર ગામનું સ્થાન ચિહ્નિત કરો.",
          en: "Upload a clear photo of the site and confirm the location pin on the village map.",
        },
      },
      {
        title: { gu: "સબમિટ કરો અને ટ્રેકિંગ આઈડી મેળવો", en: "Submit & Save Tracking ID" },
        detail: {
          gu: "અનામી અથવા સંપર્ક સાથે સબમિટ કરો. તરત જ મળેલ કેસ આઈડી નોંધી રાખો.",
          en: "Submit anonymously or with contact info, then note your generated tracking reference ID.",
        },
      },
    ],
    ctaLabel: { gu: "ફરિયાદ વિઝાર્ડ ખોલો", en: "Open Report Wizard" },
    ctaTo: "/report",
  },
  {
    id: "guide-track",
    badge: { gu: "પ્રક્રિયા ૦૨", en: "Workflow 02" },
    title: {
      gu: "ફરિયાદ ટ્રેક કરવી, સમર્થન આપવું (+1) અને SWAGAT અરજી",
      en: "Tracking Status, '+1 Me Too' & SWAGAT Petition",
    },
    summary: {
      gu: "પંચાયતની કાર્યવાહીની સમયરેખા તપાસો, સામુદાયિક સમર્થન ઉમેરો અને ગુજરાતી SWAGAT અરજી બનાવો.",
      en: "Check official trail milestones, endorse shared problems, and generate Gujarati SWAGAT petitions.",
    },
    estimatedTime: { gu: "અંદાજિત સમય: ૧ મિનિટ", en: "Estimated time: 1 min" },
    steps: [
      {
        title: { gu: "યાદી અથવા નકશામાં સમસ્યા શોધો", en: "Search List or Map View" },
        detail: {
          gu: "'સમસ્યાઓ અને પ્રગતિ' પેજ પર કેટેગરી અથવા સ્ટેટસ મુજબ ફિલ્ટર કરો, અથવા હોમ પેજ પર કેસ આઈડી નાખો.",
          en: "Filter by category/status on the Problems page, or enter your Case ID in the Home track bar.",
        },
      },
      {
        title: { gu: "અધિકૃત કાર્યવાહી ટાઇમલાઇન વાંચો", en: "Inspect Official Trail Timeline" },
        detail: {
          gu: "દરેક કેસની અંદર ગ્રામ પંચાયત ઠરાવ, TDO તપાસ નંબર અને પુરાવા ગેલેરી જોઈ શકાય છે.",
          en: "Each case detail page displays Gram Sabha resolutions, TDO inspection refs, and photo evidence.",
        },
      },
      {
        title: { gu: "'+1 Me Too' દ્વારા સમર્થન આપો", en: "Endorse with '+1 Me Too'" },
        detail: {
          gu: "જો તમારા પરિવારને પણ એ જ સમસ્યા નડતી હોય તો '+1' દબાવો જેથી અગ્રતા નક્કી થાય.",
          en: "Tap '+1 Me Too' if your household is also affected so Panchayat priority reflects real demand.",
        },
      },
      {
        title: { gu: "SWAGAT અરજી અને CSV ડાઉનલોડ", en: "Generate SWAGAT Application" },
        detail: {
          gu: "અટવાયેલા કેસો માટે 'SWAGAT અરજી બનાવો' બટનથી તૈયાર ગુજરાતી અરજી કોપી અથવા પ્રિન્ટ કરો.",
          en: "Use 'Generate SWAGAT Application' on any case to export a formatted Gujarati petition.",
        },
      },
    ],
    ctaLabel: { gu: "સમસ્યાઓ અને ટ્રેકર જુઓ", en: "Browse Problems & Tracker" },
    ctaTo: "/problems",
  },
  {
    id: "guide-help",
    badge: { gu: "પ્રક્રિયા ૦૩", en: "Workflow 03" },
    title: {
      gu: "સ્વયંસેવક નોંધણી, DPR પ્રોજેક્ટ અને CSR સહયોગ",
      en: "Volunteering Skills, DPR Packs & CSR Partnership",
    },
    summary: {
      gu: "ગામના પ્રાથમિકતા પ્રોજેક્ટ્સનો DPR અભ્યાસ કરો, કૌશલ્ય સ્વયંસેવા નોંધાવો અથવા સુધારા વિનંતી મોકલો.",
      en: "Review capital project DPR packs, pledge professional volunteer hours, or initiate CSR inquiries.",
    },
    estimatedTime: { gu: "અંદાજિત સમય: ૨ મિનિટ", en: "Estimated time: 2 mins" },
    steps: [
      {
        title: { gu: "અગ્રતા મૂડીગત પ્રોજેક્ટ્સ તપાસો", en: "Review Priority Capital Projects" },
        detail: {
          gu: "'વેજાગામને મદદ કરો' પેજ પર સ્મશાન શેડ, ચેકડેમ અને આંગણવાડી જેવા કામોના અંદાજિત ખર્ચ જુઓ.",
          en: "Inspect beneficiary counts, timelines, and cost estimates for Gram Sabha priority projects.",
        },
      },
      {
        title: { gu: "DPR પ્રોજેક્ટ પેક ખોલો", en: "Open Project Pack Modal" },
        detail: {
          gu: "કોઈપણ પ્રોજેક્ટ કાર્ડ પર ક્લિક કરીને જરૂરી મંજૂરીઓ અને અમલીકરણ માળખું જુઓ.",
          en: "Click a project card to inspect implementation structure, milestones, and oversight partners.",
        },
      },
      {
        title: { gu: "સ્વયંસેવા કે CSR ફોર્મ સબમિટ કરો", en: "Submit Volunteer or CSR Inquiry" },
        detail: {
          gu: "ડૉક્ટર, એન્જિનિયર, શિક્ષક કે CSR પ્રતિનિધિ તરીકે વિગતો મોકલી સંદર્ભ નંબર મેળવો.",
          en: "Register professional skills or submit an institutional Section 135 CSR inquiry for follow-up.",
        },
      },
    ],
    ctaLabel: { gu: "સહયોગ પેજ ખોલો", en: "Go to Help Vejagam" },
    ctaTo: "/help",
  },
  {
    id: "guide-access",
    badge: { gu: "પ્રક્રિયા ૦૪", en: "Workflow 04" },
    title: {
      gu: "સુગમ્યતા (Accessibility), અવાજ વાંચન અને ઑફલાઇન મોડ",
      en: "Using Accessibility, Voice Read-Aloud & Offline Mode",
    },
    summary: {
      gu: "દ્રષ્ટિ સહાય, ગુજરાતી ભાષા નિયંત્રણ, સ્ક્રીન રીડર અને ધીમા ઇન્ટરનેટમાં પોર્ટલનો શ્રેષ્ઠ ઉપયોગ.",
      en: "Use built-in GIGW 3.0 accessibility tools, audio narration, and offline caching features.",
    },
    estimatedTime: { gu: "ઝડપી માર્ગદર્શન", en: "Quick Reference" },
    steps: [
      {
        title: { gu: "અક્ષરનું કદ અને ભાષા બદલો", en: "Scale Text & Switch Language" },
        detail: {
          gu: "હેડર બારમાં 'A- / A / A+' દ્વારા અક્ષરો ૮૫% થી ૧૩૦% સુધી મોટા-નાના કરો અને પીળા બટનથી ગુજરાતી/English બદલો.",
          en: "Use 'A- / A / A+' in the top bar (85%–130% scale) and the amber toggle to switch between Gujarati and English.",
        },
      },
      {
        title: { gu: "સુગમ્યતા વિજેટ (UX4G) વાપરો", en: "Open Floating Accessibility Widget" },
        detail: {
          gu: "નીચે ખૂણામાં આવેલા સુગમ્યતા બટનથી હાઇ કોન્ટ્રાસ્ટ, ડિસ્લેક્સિયા ફ્રેન્ડલી ફોન્ટ અને લિંક હાઇલાઇટ ચાલુ કરો.",
          en: "Toggle High Contrast, Dyslexia-friendly fonts, and Highlight Links from the corner accessibility panel.",
        },
      },
      {
        title: { gu: "'સાંભળો (Read Aloud)' બટન દબાવો", en: "Listen with Read Aloud Buttons" },
        detail: {
          gu: "ગામનો ઇતિહાસ, વાર્તાઓ, પ્રશ્નોત્તરી અને શબ્દકોશ સીધો અવાજમાં સાંભળવા સ્પીકર આઇકોન દબાવો.",
          en: "Press the speaker button on Village History, Stories, FAQ, or Glossary cards for voice narration.",
        },
      },
    ],
    ctaLabel: { gu: "સુગમ્યતા અને સ્ક્રીન રીડર માહિતી", en: "View Accessibility Guide" },
    ctaTo: "/about#screen-reader",
  },
];
