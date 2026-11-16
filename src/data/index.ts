import type {
  Problem,
  Project,
  VillageStats,
  Update,
  AuditLogEntry,
  LedgerItem,
  BeforeAfterItem,
  SpeedTestRecord,
} from "../types";

export const villageStats: VillageStats = {
  population: 1100,
  households: 180,
  area: "~250 acres",
  distanceRajkot: "~12 km",
  openProblems: 8,
  resolvedProblems: 2,
  source: "Census 2011 / Rajkot Taluka listing & Baseline Household Survey 2026",
  asOfDate: "2026-11-16",
};

export const problems: Problem[] = [
  {
    id: "p1",
    title: {
      gu: "સ્મશાન ખરાબ હાલતમાં",
      en: "Smashan in poor condition",
    },
    category: "infrastructure",
    type: "project",
    description: {
      gu: "છત, ફ્લોરિંગ, પાણી અને એક્સેસમાં સમસ્યા. ચોમાસામાં અંતિમવિધિ કરવી અત્યંત મુશ્કેલ બને છે. મૂળભૂત આશ્રય, પાણી, લાઇટિંગ અને એપ્રોચ પાથ સાથે નવીનીકરણ તાત્કાલિક જરૂરી.",
      en: "Issues with roof, flooring, water, and access. Last rites become impossible during monsoon rains. Renovation needed with basic shelter, water, lighting, and approach path.",
    },
    location: { lat: 22.27, lng: 70.82 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "endorsed",
    authority: "Gram Panchayat",
    endorsementRef: "VP-RES/2026/088",
    receivingEntity: "Gram Panchayat Development Fund (Dedicated Smashan Head)",
    createdDate: "2026-11-01",
    meTooCount: 45,
    whatNeeded: {
      gu: "મૂળભૂત આશ્રય, પાણી પુરવઠો, સોલાર લાઇટિંગ, એપ્રોચ પાથ સાથે નવીનીકરણ",
      en: "Renovation with basic shelter, water supply, solar lighting, approach path",
    },
    costEstimate: "₹5–8 lakh",
    evidencePhotos: [
      "https://images.unsplash.com/photo-1590059390046-568eb2a297e6?w=600&auto=format&fit=crop&q=80",
    ],
    evidenceList: [
      {
        id: "ev1",
        caption: {
          gu: "સ્મશાન શેડની ક્ષતિગ્રસ્ત છત અને તૂટેલું ફ્લોરિંગ",
          en: "Damaged roof shelter and cracked flooring of the smashan",
        },
        imageUrl:
          "https://images.unsplash.com/photo-1590059390046-568eb2a297e6?w=600&auto=format&fit=crop&q=80",
        date: "2026-11-03",
        photographer: "કિરીટભાઈ સોરઠિયા (ડિજિટલ સાથી)",
        photographerRole: "Digital Sathi / Village Youth",
        location: "22.2700° N, 70.8200° E",
      },
      {
        id: "ev2",
        caption: {
          gu: "ચોમાસામાં સ્મશાન તરફ જતો કાદવવાળો કાચો રસ્તો",
          en: "Mud-logged access path towards the smashan grounds",
        },
        imageUrl:
          "https://images.unsplash.com/photo-1541888946425-d0fbb1861564?w=600&auto=format&fit=crop&q=80",
        date: "2026-11-04",
        photographer: "રમેશભાઈ પરમાર (સરપંચ પ્રતિનિધિ)",
        photographerRole: "Panchayat Field Inspector",
        location: "22.2702° N, 70.8198° E",
      },
    ],
    officialTrail: [
      {
        authority: "Gram Panchayat",
        action: "Panchayat Resolution Passed",
        date: "2026-11-10",
        referenceNumber: "VP-RES/2026/088",
        note: {
          gu: "ગ્રામ પંચાયત સભામાં સ્મશાન નવીનીકરણને અગ્રતા પ્રોજેક્ટ તરીકે સર્વાનુમતે મંજૂરી અપાઈ.",
          en: "Unanimous approval passed in Gram Sabha identifying smashan revamp as high-priority CSR ask.",
        },
      },
      {
        authority: "Taluka Development Officer (TDO)",
        action: "Site Inspection Scheduled",
        date: "2026-11-14",
        referenceNumber: "TDO/RJK/INFRA/4412",
        note: {
          gu: "તાલુકા ઇજનેર દ્વારા સ્થળ ચકાસણી અને અંદાજપત્રક ચકાસણી હાથ ધરાઈ.",
          en: "Site inspection scheduled by Taluka engineer to review technical specifications.",
        },
      },
    ],
  },
  {
    id: "p2",
    title: {
      gu: "પીવાનું પાણી ઉપલબ્ધ નથી",
      en: "Drinking water not accessible",
    },
    category: "water",
    type: "project",
    description: {
      gu: "સપ્લાય કલાકો અનિયમિત (અઠવાડિયે ૨ દિવસ માત્ર ૩૦ મિનિટ), ટેપ કવરેજ અધૂરું. પાણીમાં ક્ષાર વધુ હોવાની ફરિયાદ. સ્વતંત્ર લેબ ટેસ્ટ અને RO ફિલ્ટ્રેશન પ્લાન્ટ જરૂરી.",
      en: "Supply hours irregular (twice a week, 30 mins only). Incomplete tap distribution and high TDS salinity complaints. Independent lab test report & RO plant needed.",
    },
    location: { lat: 22.272, lng: 70.818 },
    affectedHouseholds: 160,
    affectedPeople: 950,
    status: "endorsed",
    authority: "Gram Panchayat & Gujarat Water Supply Board (GWSSB)",
    endorsementRef: "VP-WAT/2026/042",
    receivingEntity: "Village Water & Sanitation Committee (VWSC)",
    createdDate: "2026-11-01",
    meTooCount: 62,
    whatNeeded: {
      gu: "પાણી લેબ ટેસ્ટ, ફિલ્ટ્રેશન સિસ્ટમ, પાઇપલાઇન વિસ્તરણ, સરકારી યોજનાનું પુનર્જીવન",
      en: "Water test audit, community RO filtration unit, pipeline expansion",
    },
    costEstimate: "₹3–12 lakh",
    evidencePhotos: [
      "https://images.unsplash.com/photo-1541888946425-d0fbb1861564?w=600&auto=format&fit=crop&q=80",
    ],
    evidenceList: [
      {
        id: "ev3",
        caption: {
          gu: "પાણી ભરવા માટે મહિલાઓની લાંબી કતાર અને સૂકા નળ",
          en: "Queues of women with water vessels at non-functional communal taps",
        },
        imageUrl:
          "https://images.unsplash.com/photo-1541888946425-d0fbb1861564?w=600&auto=format&fit=crop&q=80",
        date: "2026-11-02",
        photographer: "પૂજાબેન ચાવડા (ડિજિટલ સાથી)",
        photographerRole: "Digital Sathi / Village Volunteer",
        location: "22.2720° N, 70.8180° E",
      },
    ],
    officialTrail: [
      {
        authority: "GWSSB Rajkot Division",
        action: "Grievance Logged",
        date: "2026-11-08",
        referenceNumber: "GWSSB/COMP/2026/891",
        note: {
          gu: "નર્મદા મુખ્ય પાઇપલાઇનમાંથી વેજાગામ હેડવર્કસ સુધી પ્રેશર વધારવા દરખાસ્ત નોંધાઈ.",
          en: "Grievance submitted for pressure enhancement from the Narmada trunk pipeline feeder.",
        },
      },
    ],
  },
  {
    id: "p3",
    title: {
      gu: "પ્રોપર્ટી કાર્ડ આપવામાં આવ્યા નથી",
      en: "Property cards not given",
    },
    category: "infrastructure",
    type: "advocacy",
    description: {
      gu: "ગામના ૧૦૦ થી વધુ ઘરોને પ્રોપર્ટી કાર્ડ (સ્વામિત્વ યોજના હેઠળ) મળ્યા નથી. ગુજરાત સરકારે ₹૨૦૦ સર્વે ફી માફ કરી છે છતાં દસ્તાવેજીકરણ અટકેલું છે.",
      en: "Over 100 households lack formal property cards (SVAMITVA sanad). Although Gujarat waived the ₹200 fee, land record documentation clinics are required.",
    },
    location: { lat: 22.271, lng: 70.821 },
    affectedHouseholds: 100,
    affectedPeople: 600,
    status: "verified",
    authority: "Talati-cum-Mantri & District Revenue Office",
    createdDate: "2026-11-01",
    meTooCount: 38,
    whatNeeded: {
      gu: "તલાટી અને રેવન્યુ ઑફિસ સાથે ફોલોઅપ, કાનૂની સહાયતા અને દસ્તાવેજ શિબિર",
      en: "Follow-up with Talati & revenue office, pro-bono legal aid and document clinics",
    },
    costEstimate: "Advocacy & Documentation Clinic",
    evidencePhotos: [],
    evidenceList: [
      {
        id: "ev4",
        caption: {
          gu: "મિલકત નોંધણી વગરના મકાનો અને કાચા પંચાયત આંકણી પત્રકો",
          en: "Unregistered dwellings awaiting formal SVAMITVA survey cards",
        },
        imageUrl:
          "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&auto=format&fit=crop&q=80",
        date: "2026-11-05",
        photographer: "અરવિંદ પટેલ (ટીમ સંશોધક)",
        photographerRole: "Internship Field Researcher",
        location: "22.2710° N, 70.8210° E",
      },
    ],
    officialTrail: [
      {
        authority: "Talati Office Vejagam",
        action: "Application Submitted",
        date: "2026-11-12",
        referenceNumber: "REV/SVAMITVA/2026/014",
        note: {
          gu: "ગામતળ સીમા નિર્ધારણ અને ડ્રોન સર્વે માટે તાલુકા વિકાસ અધિકારીને રિમાઇન્ડર પાઠવવામાં આવ્યું.",
          en: "Reminder submitted to Taluka Revenue Inspector for finalizing village boundary drone demarcation.",
        },
      },
    ],
  },
  {
    id: "p4",
    title: {
      gu: "ખુલ્લા ગટરો મચ્છરોનું કારણ",
      en: "Open drains causing mosquitoes",
    },
    category: "sanitation",
    type: "project",
    description: {
      gu: "ગામની શેરીઓમાં ખુલ્લા ગટર હોવાથી ભારે દુર્ગંધ અને મચ્છરોનો ઉપદ્રવ થાય છે. ડેન્ગ્યુ અને મેલેરિયાનો ભય. RCC સ્લેબથી ગટર ઢાંકવા અને સોક પિટ બનાવવા જરૂરી.",
      en: "Stagnant open drains across residential streets cause mosquito breeding and vector diseases. Urgently requires RCC covering slabs, regular desilting, and soak pits.",
    },
    location: { lat: 22.269, lng: 70.819 },
    affectedHouseholds: 120,
    affectedPeople: 700,
    status: "endorsed",
    authority: "Gram Panchayat & Primary Health Center (PHC)",
    endorsementRef: "VP-SAN/2026/102",
    receivingEntity: "Gram Panchayat Sanitation Committee",
    createdDate: "2026-11-01",
    meTooCount: 55,
    whatNeeded: {
      gu: "સફાઈ ઝુંબેશ, RCC ગટર ઢાંકણ, સોક પિટ, એન્ટિ-લાર્વા સ્પ્રે",
      en: "Desilting drive, RCC drainage covers, soak pits, regular larvicide treatment",
    },
    costEstimate: "₹2–5 lakh",
    evidencePhotos: [
      "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=600&auto=format&fit=crop&q=80",
    ],
    evidenceList: [
      {
        id: "ev5",
        caption: {
          gu: "રહેણાંક ઘરોની બરાબર સામે ભરાયેલું ખુલ્લું ગટરનું પાણી",
          en: "Uncovered, stagnant drainage directly adjacent to village residences",
        },
        imageUrl:
          "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=600&auto=format&fit=crop&q=80",
        date: "2026-11-03",
        photographer: "કિરીટભાઈ સોરઠિયા (ડિજિટલ સાથી)",
        photographerRole: "Digital Sathi / Village Youth",
        location: "22.2690° N, 70.8190° E",
      },
    ],
    officialTrail: [
      {
        authority: "Gram Panchayat",
        action: "Sanitation Drive Approved",
        date: "2026-11-09",
        note: {
          gu: "પંચાયતે સફાઈ ઝુંબેશ અને જંતુનાશક દવાનો છંટકાવ શરૂ કર્યો. કાયમી ઢાંકણ માટે દરખાસ્ત તૈયાર.",
          en: "Larvicide spraying initiated; proposal drafted for RCC precast slab covers.",
        },
      },
    ],
  },
  {
    id: "p5",
    title: {
      gu: "સિટી બસ અથવા GSRTC સેવા નથી",
      en: "No city bus or GSRTC service",
    },
    category: "transport",
    type: "advocacy",
    description: {
      gu: "રાજકોટ માત્ર ૧૨ કિમી દૂર હોવા છતાં નિયમિત બસ સ્ટોપ નથી. વિદ્યાર્થીઓ અને શ્રમિકોને ખાનગી છકડામાં જોખમી મુસાફરી કરવી પડે છે.",
      en: "Despite being 12 km from Rajkot and near Atal Sarovar, no scheduled bus stops here. Students and daily workers rely on crowded private vehicles.",
    },
    location: { lat: 22.268, lng: 70.822 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "filed",
    authority: "GSRTC Divisional Office & Rajkot Municipal Transport Service (RMTS)",
    createdDate: "2026-11-01",
    meTooCount: 72,
    whatNeeded: {
      gu: "વિદ્યાર્થી-શ્રમિક માંગણી સર્વે, સ્ટોપ નિર્ધારણ, ડેપો મેનેજરને સંયુક્ત આવેદન",
      en: "Route feasibility survey, official bus shelter designation, joint memorandum to GSRTC Depot Manager",
    },
    costEstimate: "Advocacy & Route Sanction",
    evidencePhotos: [],
    evidenceList: [
      {
        id: "ev6",
        caption: {
          gu: "હાઇવે જંક્શન પર બસની રાહ જોતા શાળાના વિદ્યાર્થીઓ",
          en: "Students waiting on roadside highway junction due to lack of village bus route",
        },
        imageUrl:
          "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80",
        date: "2026-11-07",
        photographer: "દેવશીભાઈ પટેલ (ગ્રામ વડીલ)",
        photographerRole: "Elder & Commuter Representative",
        location: "22.2680° N, 70.8220° E",
      },
    ],
    officialTrail: [
      {
        authority: "GSRTC Divisional Controller Rajkot",
        action: "Memorandum Filed",
        date: "2026-11-12",
        referenceNumber: "GSRTC/RJK/TRAFFIC/9821",
        note: {
          gu: "૧૮૦ પરિવારોની સહીઓ સાથે સવાર અને સાંજે ૨-૨ ટ્રીપ શરૂ કરવા સત્તાવાર અરજી સુપરત કરી.",
          en: "Formal representation with 180 household signatures submitted for 2 morning and 2 evening scheduled trips.",
        },
      },
    ],
  },
  {
    id: "p6",
    title: {
      gu: "કમ્યુનિટી સેન્ટર નથી",
      en: "No community center",
    },
    category: "infrastructure",
    type: "project",
    description: {
      gu: "ગામમાં લગ્ન પ્રસંગ, ગ્રામસભા, તાલીમ શિબિર કે મહિલા મંડળ માટે કોઈ સાર્વજનિક હોલ નથી. પંચાયત જમીન ઉપલબ્ધ છે, જ્યાં બહુહેતુક કેન્દ્ર બનાવી શકાય.",
      en: "Village has no multi-purpose hall for Gram Sabhas, vocational training, women self-help groups or public events. Dedicated panchayat land is available.",
    },
    location: { lat: 22.271, lng: 70.82 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "endorsed",
    authority: "Gram Panchayat",
    endorsementRef: "VP-HALL/2026/015",
    receivingEntity: "Gram Panchayat Infrastructure Trust",
    createdDate: "2026-11-01",
    meTooCount: 80,
    whatNeeded: {
      gu: "જમીન ફાળવણી મંજૂર, આર્કિટેક્ચરલ પ્લાન, દાતા/CSR સ્પોન્સરશિપ",
      en: "Architectural blueprint, CSR capital sponsor for construction of 3,000 sq ft hall",
    },
    costEstimate: "₹15–25 lakh",
    evidencePhotos: [
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&auto=format&fit=crop&q=80",
    ],
    evidenceList: [
      {
        id: "ev7",
        caption: {
          gu: "કમ્યુનિટી સેન્ટર માટે ફાળવેલી ખુલ્લી પંચાયત જમીન",
          en: "Demarcated open panchayat land earmarked for community hall construction",
        },
        imageUrl:
          "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&fit=crop&q=80",
        date: "2026-11-04",
        photographer: "રમેશભાઈ સોરઠિયા (ગામ સભ્ય)",
        photographerRole: "Panchayat Ward Member",
        location: "22.2710° N, 70.8200° E",
      },
    ],
    officialTrail: [
      {
        authority: "Gram Panchayat",
        action: "Land Earmarked & Resolution Passed",
        date: "2026-11-08",
        referenceNumber: "VP-HALL/2026/015",
        note: {
          gu: "વેજાગામ પંચાયત જમીન સર્વે નંબર ૧૪૨ પર સમુદાય ભવન નિર્માણની મંજૂરી.",
          en: "Land demarcated under survey no. 142 for multipurpose community hall.",
        },
      },
    ],
  },
  {
    id: "p7",
    title: {
      gu: "એક જ રસ્તો જે બ્લોક થાય છે",
      en: "Single road that gets blocked",
    },
    category: "roads",
    type: "advocacy",
    description: {
      gu: "ગામમાં પ્રવેશવાનો એકમાત્ર એપ્રોચ રોડ છે, જ્યાં ટ્રેક્ટર કે પાણી ભરાવાથી વારંવાર કલાકો સુધી ટ્રાફિક જામ થાય છે. ઇમરજન્સી એમ્બ્યુલન્સ પ્રવેશ માટે મોટો ખતરો.",
      en: "A single bottleneck approach road connects the village. During agricultural transport or rains, blockages occur for hours, cutting off emergency 108 ambulance access.",
    },
    location: { lat: 22.27, lng: 70.815 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "verified",
    authority: "Taluka Panchayat & Roads and Buildings Dept (R&B)",
    createdDate: "2026-11-01",
    meTooCount: 65,
    whatNeeded: {
      gu: "બ્લોકેજનો લોગ (તારીખ, સમય, કારણ), કટોકટી કેસ રિપોર્ટ, વૈકલ્પિક રિંગ રોડ કનેક્ટર",
      en: "Blockage log, emergency incident records, alternative connector road to 2nd Ring Road",
    },
    costEstimate: "Advocacy & R&B Sanction",
    evidencePhotos: [],
    evidenceList: [
      {
        id: "ev8",
        caption: {
          gu: "સાંકડો પ્રવેશ માર્ગ જ્યાં વાહનો પસાર થવામાં અવરોધ થાય છે",
          en: "Narrow bottleneck curve on the village approach road",
        },
        imageUrl:
          "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600&auto=format&fit=crop&q=80",
        date: "2026-11-06",
        photographer: "કિરીટભાઈ સોરઠિયા (ડિજિટલ સાથી)",
        photographerRole: "Digital Sathi",
        location: "22.2700° N, 70.8150° E",
      },
    ],
    officialTrail: [
      {
        authority: "Rajkot Taluka R&B Sub-Division",
        action: "Site Survey Conducted",
        date: "2026-11-13",
        referenceNumber: "RNB/RJK/ROAD/2026/102",
        note: {
          gu: "રસ્તાનું પહોળાણ અને પેવર બ્લોક/ડામર કામગીરીનો પ્રારંભિક અંદાજ તૈયાર કરાયો.",
          en: "Road widening assessment completed by assistant engineer.",
        },
      },
    ],
  },
  {
    id: "p8",
    title: {
      gu: "કનેક્ટિવિટી સમસ્યાઓ",
      en: "Connectivity problems",
    },
    category: "connectivity",
    type: "advocacy",
    description: {
      gu: "ગામમાં 4G મોબાઇલ સિગ્નલ અત્યંત નબળું છે (ડ્રોપ કોલ્સ અને 1 Mbps થી ઓછી સ્પીડ). વિદ્યાર્થીઓ ઓનલાઇન અભ્યાસ અને પંચાયત ડિજિટલ સેવાઓ અટકે છે.",
      en: "Severe indoor call drops and sub-1 Mbps mobile data speeds. Students and local entrepreneurs struggle with basic digital access. Operator speed-test data needed.",
    },
    location: { lat: 22.269, lng: 70.821 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "reported",
    authority: "Telecom Operators (Jio, Airtel, Vi) & TRAI / DoT Gujarat",
    createdDate: "2026-11-01",
    meTooCount: 48,
    whatNeeded: {
      gu: "સ્થાન અને ઓપરેટર આધારિત ક્રાઉડસોર્સ્ડ સ્પીડ ટેસ્ટ ડેટા અને ટાવર દરખાસ્ત",
      en: "Crowdsourced speed-test logging across operators to petition for an in-village micro-tower",
    },
    costEstimate: "Advocacy & Speed Test Audit",
    evidencePhotos: [],
    evidenceList: [
      {
        id: "ev9",
        caption: {
          gu: "ગામની સીમમાં મોબાઇલ સિગ્નલ શોધતા વિદ્યાર્થીઓ",
          en: "Local youth walking to high ground to catch mobile network bars",
        },
        imageUrl:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80",
        date: "2026-11-08",
        photographer: "પૂજાબેન ચાવડા (ડિજિટલ સાથી)",
        photographerRole: "Digital Sathi",
        location: "22.2690° N, 70.8210° E",
      },
    ],
    officialTrail: [
      {
        authority: "TRAI Grievance Cell",
        action: "Case Logged",
        date: "2026-11-15",
        referenceNumber: "TRAI/GUJ/2026/5129",
        note: {
          gu: "વેજાગામ ક્લસ્ટર માટે સિગ્નલ કવરેજ ઓડિટ હાથ ધરવા ઓપરેટર્સને નિર્દેશ.",
          en: "Directed telecom service providers to submit signal coverage map for Vejagam.",
        },
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "proj1",
    problemId: "p1",
    title: {
      gu: "સ્મશાન નવીનીકરણ",
      en: "Smashan Renovation",
    },
    outcome: {
      gu: "છત, ફ્લોરિંગ, પાણી, લાઇટિંગ અને એપ્રોચ પાથ સાથે સન્માનજનક સ્મશાન",
      en: "Dignified smashan with roof, flooring, water, solar lights, and approach path",
    },
    beneficiaries: 1100,
    costRange: "₹5–8 lakh",
    fundedPercent: 25,
    timeline: "3–4 months",
    implementingPartner: "Gram Panchayat",
    status: "endorsed",
  },
  {
    id: "proj2",
    problemId: "p2",
    title: {
      gu: "પીવાના પાણીની વ્યવસ્થા",
      en: "Drinking Water System",
    },
    outcome: {
      gu: "તમામ ૧૮૦ ઘરોને નિયમિત સ્વચ્છ પીવાનું પાણી ઉપલબ્ધ",
      en: "Clean, tested drinking water accessible to all 180 households",
    },
    beneficiaries: 950,
    costRange: "₹3–12 lakh",
    fundedPercent: 15,
    timeline: "4–6 months",
    implementingPartner: "Gram Panchayat + State Water Agency (GWSSB)",
    status: "endorsed",
  },
  {
    id: "proj3",
    problemId: "p4",
    title: {
      gu: "ગટર ઢાંકણ અને સ્વચ્છતા",
      en: "Drain Covering & Sanitation",
    },
    outcome: {
      gu: "RCC સ્લેબથી ઢાંકેલા ગટર, શૂન્ય મચ્છર સંવર્ધન અને સ્વચ્છ શેરીઓ",
      en: "Covered drains with RCC slabs, eliminated mosquito stagnation, clean streets",
    },
    beneficiaries: 700,
    costRange: "₹2–5 lakh",
    fundedPercent: 40,
    timeline: "2–3 months",
    implementingPartner: "Gram Panchayat & Health Dept",
    status: "endorsed",
  },
  {
    id: "proj4",
    problemId: "p6",
    title: {
      gu: "કમ્યુનિટી સેન્ટર",
      en: "Community Center",
    },
    outcome: {
      gu: "ગામની સભાઓ, કૌશલ્ય તાલીમ અને કાર્યક્રમો માટે બહુહેતુક સમુદાય ભવન",
      en: "Multi-purpose community hall for village assemblies, skill workshops and celebrations",
    },
    beneficiaries: 1100,
    costRange: "₹15–25 lakh",
    fundedPercent: 10,
    timeline: "6–9 months",
    implementingPartner: "Gram Panchayat",
    status: "endorsed",
  },
];

export const updates: Update[] = [
  {
    id: "u1",
    date: "2026-11-16",
    title: {
      gu: "વેજાગામ પ્લેટફોર્મનું સત્તાવાર લોન્ચિંગ",
      en: "Official Launch of Vejagam Village Platform",
    },
    text: {
      gu: "સરપંચશ્રી અને તલાટીશ્રીની ઉપસ્થિતિમાં પ્લેટફોર્મ ખુલ્લું મૂકવામાં આવ્યું. ૮ મૂળભૂત સમસ્યાઓ પુરાવા સાથે સાર્વજનિક કરાઈ.",
      en: "Platform publicly unveiled with Sarpanch and Talati endorsement. All 8 known core issues documented with photographic evidence.",
    },
    category: "Milestone",
  },
  {
    id: "u2",
    date: "2026-11-12",
    title: {
      gu: "GSRTC ડેપો મેનેજરને આવેદનપત્ર સુપરત",
      en: "Bus Route Memorandum Submitted to GSRTC",
    },
    text: {
      gu: "૧૮૦ ગ્રામજનોની સહીઓ સાથે વિદ્યાર્થીઓ અને શ્રમિકો માટે સવાર-સાંજ બસ સુવિધા શરૂ કરવા રાજકોટ ડેપોને આવેદન આપ્યું.",
      en: "Petition backed by 180 verified household signatures presented to GSRTC Rajkot Depot for scheduled student and worker transit stops.",
    },
    category: "Advocacy",
  },
  {
    id: "u3",
    date: "2026-11-10",
    title: {
      gu: "પંચાયત સભામાં ૪ મુખ્ય પ્રોજેક્ટ્સને મંજૂરી",
      en: "Gram Panchayat Endorses 4 Key Capital Projects",
    },
    text: {
      gu: "સ્મશાન નવીનીકરણ, પીવાનું પાણી, ગટર ઢાંકણ અને કમ્યુનિટી હોલ માટે ગ્રામસભામાં સત્તાવાર ઠરાવ પસાર કરાયો.",
      en: "Formal resolutions passed for smashan renovation, drinking water RO, drain covering, and community hall.",
    },
    category: "Governance",
  },
  {
    id: "u4",
    date: "2026-11-05",
    title: {
      gu: "ઘર-ઘર બેઝલાઇન સર્વેક્ષણ શરૂ",
      en: "Baseline Household Survey Rolled Out",
    },
    text: {
      gu: "ડિજિટલ સાથીઓ દ્વારા ૮૦% ઘરોને આવરી લેવાના લક્ષ્ય સાથે વસ્તી, જમીન અને જરૂરિયાતોનું સર્વેક્ષણ શરૂ થયું.",
      en: "Digital Sathis initiated door-to-door surveying aiming for 80%+ household coverage to verify living metrics.",
    },
    category: "Field Survey",
  },
];

export const infrastructureSnapshot = {
  has: [
    { gu: "પ્રાથમિક શાળા (ધો. ૧ થી ૮)", en: "Primary School (Std 1–8)" },
    { gu: "આંગણવાડી કેન્દ્ર", en: "Anganwadi Center" },
    { gu: "મંદિરો અને ધાર્મિક સ્થળો", en: "Temples & Sacred Sites" },
    { gu: "ત્રિ-તબક્કા વિજળી પુરવઠો", en: "Three-Phase Power Grid" },
    { gu: "ગ્રામ પંચાયત કચેરી", en: "Gram Panchayat Office" },
    { gu: "ડેરી સહકારી મંડળી કેન્દ્ર", en: "Milk Producers Cooperative Depot" },
  ],
  lacks: [
    { gu: "સુલભ પીવાનું પાણી", en: "Accessible Drinking Water", problemId: "p2" },
    { gu: "પ્રાથમિક આરોગ્ય કેન્દ્ર (PHC)", en: "Primary Health Center / Sub-Center" },
    { gu: "બહુહેતુક સમુદાય હોલ", en: "Multi-purpose Community Center", problemId: "p6" },
    { gu: "નિયમિત શહેર બસ / GSRTC સ્ટોપ", en: "Scheduled City Bus / GSRTC Transit", problemId: "p5" },
    { gu: "વિશ્વસનીય મોબાઇલ / 4G કનેક્ટિવિટી", en: "Reliable Mobile / Broadband Connectivity", problemId: "p8" },
    { gu: "ઢાંકેલા ગટર અને સેનિટેશન", en: "Covered Underground / Box Drains", problemId: "p4" },
    { gu: "દ્વિતીય કટોકટી એક્સેસ રસ્તો", en: "Secondary Emergency Access Road", problemId: "p7" },
  ],
};

export const auditLogs: AuditLogEntry[] = [
  {
    id: "aud-001",
    problemId: "p1",
    problemTitle: "Smashan in poor condition",
    timestamp: "2026-11-10 14:30",
    actor: "રમેશભાઈ પરમાર (સરપંચ)",
    role: "Panchayat Admin",
    action: "Status changed: Verified → Endorsed",
    note: "ગ્રામસભા ઠરાવ ક્રમાંક ૮૮ અન્વયે મંજૂર કરવામાં આવ્યું.",
  },
  {
    id: "aud-002",
    problemId: "p2",
    problemTitle: "Drinking water not accessible",
    timestamp: "2026-11-09 11:15",
    actor: "કિરીટ સોરઠિયા (ડિજિટલ સાથી)",
    role: "Digital Sathi",
    action: "Evidence Uploaded",
    note: "પાણી પુરવઠાની અછત દર્શાવતા જીપીએસ ટેગવાળા ફોટા જોડ્યા.",
  },
  {
    id: "aud-003",
    problemId: "p5",
    problemTitle: "No city bus or GSRTC service",
    timestamp: "2026-11-12 16:45",
    actor: "ટીમ લીડ / ઇન્ટર્નશિપ પ્રતિનિધિ",
    role: "Team Lead",
    action: "Status changed: Verified → Filed",
    note: "GSRTC રાજકોટ ડિવિઝનલ ઑફિસ ખાતે ૧૮૦ સહીઓ સાથે આવેદન આપ્યું.",
  },
  {
    id: "aud-004",
    problemId: "p4",
    problemTitle: "Open drains causing mosquitoes",
    timestamp: "2026-11-09 10:00",
    actor: "તલાટી-કમ-મંત્રીશ્રી",
    role: "Moderator",
    action: "Review & Verification Completed",
    note: "આરોગ્ય વિભાગને તાત્કાલિક દવાનો છંટકાવ કરવા લેટર લખ્યો.",
  },
];

export const ledgerItems: LedgerItem[] = [
  {
    id: "led-01",
    date: "2026-11-12",
    projectTitle: {
      gu: "સ્મશાન નવીનીકરણ",
      en: "Smashan Renovation",
    },
    contributor: "શ્રી રાજકોટ સેવા ટ્રસ્ટ (સ્થાનિક દાતા)",
    type: "financial",
    amount: "₹1,25,000",
    status: "allocated",
    purpose: {
      gu: "સ્મશાનના છતના પતરા અને એપ્રોચ પેવર બ્લોક માટે એડવાન્સ",
      en: "Advance allocation for roof sheeting and approach path pavers",
    },
  },
  {
    id: "led-02",
    date: "2026-11-08",
    projectTitle: {
      gu: "ગટર ઢાંકણ અને સફાઈ",
      en: "Drain Covering & Sanitation",
    },
    contributor: "વેજાગામ યુવા ગ્રુપ (શ્રમદાન & ઇન-કાઇન્ડ)",
    type: "in-kind",
    amount: "૨૫ RCC સ્લેબ્સ (મૂલ્ય ₹૩૫,૦૦૦)",
    status: "utilized",
    purpose: {
      gu: "શાળા ચોક નજીક ગટર ઢાંકવા માટે પ્રીકાસ્ટ સ્લેબ્સ લગાવ્યા",
      en: "Installed precast RCC slabs over open drain outside primary school",
    },
  },
  {
    id: "led-03",
    date: "2026-11-04",
    projectTitle: {
      gu: "પીવાના પાણીની ગુણવત્તા ટેસ્ટિંગ",
      en: "Drinking Water Quality Testing",
    },
    contributor: "વોટર એઇડ પાર્ટનર લેબ",
    type: "in-kind",
    amount: "૪ પોઇન્ટ લેબ એનાલિસિસ (મૂલ્ય ₹૧૨,૦૦૦)",
    status: "utilized",
    purpose: {
      gu: "ગામના બોરવેલ અને નર્મદા ટેપ પાણીના TDS અને બેક્ટેરિયા રિપોર્ટ",
      en: "Comprehensive physical and chemical water sample testing across 4 taps",
    },
  },
];

export const beforeAfterItems: BeforeAfterItem[] = [
  {
    id: "ba-1",
    title: {
      gu: "શાળા માર્ગ પર ગટર ઢાંકણ અને સફાઈ",
      en: "Drain Covering outside Primary School",
    },
    category: "sanitation",
    beforeDesc: {
      gu: "બાળકો માટે અસહ્ય દુર્ગંધ અને વરસાદી કાદવ વચ્ચે ખુલ્લું ગટર વહેતું હતું.",
      en: "Exposed overflowing trench creating foul stench and breeding insects right by school gate.",
    },
    afterDesc: {
      gu: "પંચાયત અને યુવાનો દ્વારા પ્રીકાસ્ટ RCC સ્લેબ પાથરી સુરક્ષિત ફૂટપાથ બનાવ્યો.",
      en: "Precast reinforced concrete slabs installed to create safe, clean walkway for 180+ children.",
    },
    beforeImage:
      "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=600&auto=format&fit=crop&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1541888946425-d0fbb1861564?w=600&auto=format&fit=crop&q=80",
    resolvedDate: "2026-11-09",
    beneficiaries: 220,
  },
  {
    id: "ba-2",
    title: {
      gu: "સ્મશાન એપ્રોચ પાથ પ્રાથમિક સફાઈ અને માટીકામ",
      en: "Smashan Access Path Leveling & Clearing",
    },
    category: "infrastructure",
    beforeDesc: {
      gu: "કાંટાળી ઝાડીઓ અને કાદવના કારણે પગપાળા જવું પણ અશક્ય હતું.",
      en: "Wild thorny overgrowth and mud ruts prevented vehicle or cart passage.",
    },
    afterDesc: {
      gu: "જેસીબી દ્વારા માટી સમથળ કરી મોરમ પાથરી વાહનો માટે પ્રવેશ સુગમ બનાવ્યો.",
      en: "Cleared and leveled with crushed gravel base allowing dignified passage in all seasons.",
    },
    beforeImage:
      "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600&auto=format&fit=crop&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&auto=format&fit=crop&q=80",
    resolvedDate: "2026-11-13",
    beneficiaries: 1100,
  },
];

export const initialSpeedTests: SpeedTestRecord[] = [
  {
    id: "st-1",
    operator: "Jio",
    downloadMbps: 1.4,
    uploadMbps: 0.3,
    pingMs: 145,
    locationArea: "ગામ ચોક (Main Square)",
    date: "2026-11-15",
  },
  {
    id: "st-2",
    operator: "Airtel",
    downloadMbps: 2.1,
    uploadMbps: 0.5,
    pingMs: 120,
    locationArea: "પ્રાથમિક શાળા પાસે",
    date: "2026-11-14",
  },
  {
    id: "st-3",
    operator: "Vi",
    downloadMbps: 0.8,
    uploadMbps: 0.1,
    pingMs: 230,
    locationArea: "પૂર્વ સીમ વાડી વિસ્તાર",
    date: "2026-11-13",
  },
  {
    id: "st-4",
    operator: "BSNL",
    downloadMbps: 0.4,
    uploadMbps: 0.1,
    pingMs: 310,
    locationArea: "પંચાયત ઓફિસ અંદર",
    date: "2026-11-12",
  },
];
