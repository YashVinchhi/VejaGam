import type { Problem, Project, VillageStats, Update } from "../types";

export const villageStats: VillageStats = {
  population: 1100,
  households: 180,
  area: "~250 acres",
  distanceRajkot: "~12 km",
  openProblems: 8,
  resolvedProblems: 0,
  source: "Census 2011 / Rajkot Taluka listing (to be replaced with survey data)",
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
      gu: "છત, ફ્લોરિંગ, પાણી અને એક્સેસમાં સમસ્યા. મૂળભૂત આશ્રય, પાણી, લાઇટિંગ અને એપ્રોચ પાથ સાથે નવીનીકરણ જરૂરી.",
      en: "Issues with roof, flooring, water, and access. Renovation needed with basic shelter, water, lighting, and approach path.",
    },
    location: { lat: 22.27, lng: 70.82 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "endorsed",
    authority: "Gram Panchayat",
    createdDate: "2026-11-01",
    meTooCount: 45,
    whatNeeded: {
      gu: "મૂળભૂત આશ્રય, પાણી પુરવઠો, લાઇટિંગ, એપ્રોચ પાથ સાથે નવીનીકરણ",
      en: "Renovation with basic shelter, water supply, lighting, approach path",
    },
    costEstimate: "₹5–8 lakh",
    evidencePhotos: [],
    officialTrail: [
      {
        authority: "Gram Panchayat",
        action: "Endorsed",
        date: "2026-11-10",
        note: {
          gu: "ગ્રામ પંચાયતે નવીનીકરણ માટે સમર્થન આપ્યું",
          en: "Gram Panchayat endorsed renovation",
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
      gu: "સપ્લાય કલાકો મર્યાદિત, ટેપ કવરેજ અધૂરું. સ્વતંત્ર પાણી ટેસ્ટ રિપોર્ટ જરૂરી.",
      en: "Limited supply hours, incomplete tap coverage. Independent water test report needed.",
    },
    location: { lat: 22.272, lng: 70.818 },
    affectedHouseholds: 160,
    affectedPeople: 950,
    status: "endorsed",
    authority: "Gram Panchayat, State water supply agency",
    createdDate: "2026-11-01",
    meTooCount: 62,
    whatNeeded: {
      gu: "પાણી ટેસ્ટ, સ્ત્રોત ચકાસણી, સરકારી યોજનાની સ્થિતિ",
      en: "Water test, source verification, government scheme status check",
    },
    costEstimate: "₹3–12 lakh (depends on test & source)",
    evidencePhotos: [],
    officialTrail: [],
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
      gu: "ઘણા ઘરોને પ્રોપર્ટી કાર્ડ મળ્યા નથી. ગુજરાતે ₹૨૦૦ સર્વે ફી માફ કરી હોવાનું કહેવાય છે.",
      en: "Many households have not received property cards. Gujarat is reported to have waived the ₹200 survey fee.",
    },
    location: { lat: 22.271, lng: 70.821 },
    affectedHouseholds: 100,
    affectedPeople: 600,
    status: "verified",
    authority: "Talati, Revenue office",
    createdDate: "2026-11-01",
    meTooCount: 38,
    whatNeeded: {
      gu: "તલાટી અને રેવન્યુ ઑફિસ સાથે ફોલોઅપ, કાનૂની મદદ અને દસ્તાવેજ ક્લિનિક",
      en: "Follow up with Talati and revenue office, legal help and document clinics",
    },
    evidencePhotos: [],
    officialTrail: [],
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
      gu: "ખુલ્લા ગટરો, ચોમાસામાં વધુ ખરાબ. સફાઈ ઝુંબેશ, ઢાંકવું અથવા ગટર વાળવું જરૂરી.",
      en: "Open drains, worst during monsoon. Cleaning drive, covering or redirecting drains needed.",
    },
    location: { lat: 22.269, lng: 70.819 },
    affectedHouseholds: 120,
    affectedPeople: 700,
    status: "endorsed",
    authority: "Gram Panchayat, Health department",
    createdDate: "2026-11-01",
    meTooCount: 55,
    whatNeeded: {
      gu: "સફાઈ ઝુંબેશ, ગટર ઢાંકવું/વાળવું, સોક પિટ, લાર્વીસાઈડ",
      en: "Cleaning drive, covering/redirecting drains, soak pits, larvicide",
    },
    costEstimate: "₹2–5 lakh",
    evidencePhotos: [],
    officialTrail: [],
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
      gu: "GSRTC ગુજરાતના ૯૯.૩% ગામોને આવરી લે છે. વેજાગામ માટે ફ્રીક્વન્સી, ટાઇમિંગ અને સ્ટોપ ગેપ.",
      en: "GSRTC covers 99.3% of Gujarat's villages. This is a frequency, timing and stop gap for Vejagam.",
    },
    location: { lat: 22.268, lng: 70.822 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "verified",
    authority: "GSRTC divisional office, Rajkot city bus authority",
    createdDate: "2026-11-01",
    meTooCount: 72,
    whatNeeded: {
      gu: "વિદ્યાર્થીઓ અને કામદારોની ગણતરી, મુસાફરીનો સમય, ઇચ્છિત સ્ટોપ, હસ્તાક્ષર",
      en: "Student and worker counts, travel times, wanted stops, signatures",
    },
    evidencePhotos: [],
    officialTrail: [],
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
      gu: "ગામમાં કોઈ સમુદાય કેન્દ્ર નથી. પંચાયત જમીન પર બાંધકામ અથવા હાલના હોલનો ઉપયોગ.",
      en: "No community center in the village. Construction on panchayat land or interim use of existing hall.",
    },
    location: { lat: 22.271, lng: 70.82 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "endorsed",
    authority: "Gram Panchayat",
    createdDate: "2026-11-01",
    meTooCount: 80,
    whatNeeded: {
      gu: "જમીન/ઇમારત, ઉપયોગ અને અપેક્ષિત વપરાશકર્તાઓ. મૂડી ખર્ચ.",
      en: "Land/building, intended uses and expected users. One-time capital cost.",
    },
    costEstimate: "₹15–25 lakh",
    evidencePhotos: [],
    officialTrail: [],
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
      gu: "ગામમાં એક જ એક્સેસ રોડ છે જે વારંવાર બ્લોક થાય છે. કટોકટી પ્રવેશ માટે સમસ્યા.",
      en: "Single access road to the village that gets frequently blocked. Emergency access issue.",
    },
    location: { lat: 22.27, lng: 70.815 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "verified",
    authority: "Taluka Panchayat, Roads and buildings department",
    createdDate: "2026-11-01",
    meTooCount: 65,
    whatNeeded: {
      gu: "બ્લોકેજનો લોગ (તારીખ, અવધિ, કારણ), કટોકટી-એક્સેસ કેસો, વૈકલ્પિક માર્ગ",
      en: "Blockage log (date, duration, cause), emergency-access cases, alternate route options",
    },
    evidencePhotos: [],
    officialTrail: [],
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
      gu: "નબળું મોબાઇલ નેટવર્ક અને ઈન્ટરનેટ કનેક્ટિવિટી.",
      en: "Poor mobile network and internet connectivity.",
    },
    location: { lat: 22.269, lng: 70.821 },
    affectedHouseholds: 180,
    affectedPeople: 1100,
    status: "reported",
    authority: "Telecom operators, TRAI",
    createdDate: "2026-11-01",
    meTooCount: 48,
    whatNeeded: {
      gu: "સ્થાન અને ઓપરેટર દ્વારા ક્રાઉડસોર્સ્ડ સ્પીડ ટેસ્ટ ડેટા",
      en: "Crowdsourced speed test data by location and operator",
    },
    evidencePhotos: [],
    officialTrail: [],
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
      gu: "છત, ફ્લોરિંગ, પાણી, લાઇટિંગ અને એપ્રોચ પાથ સાથે નવીનીકૃત સ્મશાન",
      en: "Renovated smashan with roof, flooring, water, lighting, and approach path",
    },
    beneficiaries: 1100,
    costRange: "₹5–8 lakh",
    fundedPercent: 0,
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
      gu: "તમામ ઘરોને સ્વચ્છ પીવાનું પાણી ઉપલબ્ધ",
      en: "Clean drinking water accessible to all households",
    },
    beneficiaries: 950,
    costRange: "₹3–12 lakh",
    fundedPercent: 0,
    timeline: "4–6 months",
    implementingPartner: "Gram Panchayat + State water agency",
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
      gu: "ઢાંકેલા ગટર, ઓછા મચ્છરો, સ્વચ્છ ગામ",
      en: "Covered drains, fewer mosquitoes, cleaner village",
    },
    beneficiaries: 700,
    costRange: "₹2–5 lakh",
    fundedPercent: 0,
    timeline: "2–3 months",
    implementingPartner: "Gram Panchayat",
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
      gu: "ગામ માટે બહુહેતુક સમુદાય કેન્દ્ર",
      en: "Multi-purpose community center for the village",
    },
    beneficiaries: 1100,
    costRange: "₹15–25 lakh",
    fundedPercent: 0,
    timeline: "6–9 months",
    implementingPartner: "Gram Panchayat",
    status: "endorsed",
  },
];

export const updates: Update[] = [
  {
    id: "u1",
    date: "2026-11-16",
    text: {
      gu: "વેજાગામ ગ્રામ પ્લેટફોર્મ લૉન્ચ થયું. આઠ સમસ્યાઓ દસ્તાવેજીકૃત.",
      en: "Vejagam Village Platform launched. Eight problems documented.",
    },
  },
  {
    id: "u2",
    date: "2026-11-10",
    text: {
      gu: "ગ્રામ પંચાયતે ચાર મુખ્ય પ્રોજેક્ટ્સ માટે સમર્થન આપ્યું.",
      en: "Gram Panchayat endorsed four key projects.",
    },
  },
  {
    id: "u3",
    date: "2026-11-05",
    text: {
      gu: "બેઝલાઇન સર્વે શરૂ. ૮૦% ઘરોને આવરી લેવાનું લક્ષ્ય.",
      en: "Baseline survey started. Target: cover 80% of households.",
    },
  },
];

export const infrastructureSnapshot = {
  has: [
    { gu: "પ્રાથમિક શાળા", en: "Primary School" },
    { gu: "આંગણવાડી", en: "Anganwadi" },
    { gu: "મંદિરો", en: "Temples" },
    { gu: "વિજળી", en: "Electricity" },
    { gu: "ગ્રામ પંચાયત ઓફિસ", en: "Gram Panchayat Office" },
  ],
  lacks: [
    { gu: "સુલભ પીવાનું પાણી", en: "Accessible Drinking Water", problemId: "p2" },
    { gu: "સ્વાસ્થ્ય કેન્દ્ર", en: "Health Centre" },
    { gu: "સમુદાય કેન્દ્ર", en: "Community Center", problemId: "p6" },
    { gu: "શહેર બસ / GSRTC", en: "City Bus / GSRTC", problemId: "p5" },
    { gu: "સારી કનેક્ટિવિટી", en: "Good Connectivity", problemId: "p8" },
    { gu: "ઢાંકેલા ગટર", en: "Covered Drains", problemId: "p4" },
  ],
};
