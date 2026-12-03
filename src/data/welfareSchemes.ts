export type SchemeCategory =
  | "agriculture"
  | "health"
  | "housing"
  | "energy-water"
  | "women-employment";

export interface WelfareScheme {
  id: string;
  category: SchemeCategory;
  level: "central" | "state";
  title: { gu: string; en: string };
  department: { gu: string; en: string };
  benefit: { gu: string; en: string };
  eligibility: { gu: string; en: string };
  documents: Array<{ gu: string; en: string }>;
  applyChannel: { gu: string; en: string };
  officialUrl: string;
}

export const schemeCategories: Array<{
  id: SchemeCategory | "all";
  label: { gu: string; en: string };
}> = [
  { id: "all", label: { gu: "બધી યોજનાઓ", en: "All Schemes" } },
  { id: "agriculture", label: { gu: "ખેતી અને પશુપાલન", en: "Agriculture & Dairy" } },
  { id: "health", label: { gu: "આરોગ્ય અને વીમો", en: "Health & Insurance" } },
  { id: "housing", label: { gu: "આવાસ અને સુવિધા", en: "Housing & Shelter" } },
  { id: "energy-water", label: { gu: "પાણી અને સૌર ઊર્જા", en: "Water & Solar Energy" } },
  { id: "women-employment", label: { gu: "મહિલા અને રોજગાર", en: "Women & Livelihood" } },
];

export const welfareSchemes: WelfareScheme[] = [
  {
    id: "scheme-pmkisan",
    category: "agriculture",
    level: "central",
    title: {
      gu: "પીએમ-કિસાન સન્માન નિધિ (PM-KISAN)",
      en: "PM-KISAN Samman Nidhi",
    },
    department: {
      gu: "કૃષિ અને ખેડૂત કલ્યાણ મંત્રાલય",
      en: "Ministry of Agriculture & Farmers Welfare",
    },
    benefit: {
      gu: "પાત્ર ખેડૂત પરિવારને વાર્ષિક ₹૬,૦૦૦ સીધી બેંક સહાય (₹૨,૦૦૦ ના ત્રણ હપ્તામાં).",
      en: "₹6,000 per year income support in three equal ₹2,000 DBT installments to eligible landholding farmer families.",
    },
    eligibility: {
      gu: "ગ્રામીણ ખેતીલાયક જમીન ધરાવતા ખેડૂત પરિવારો (e-KYC ફરજિયાત).",
      en: "Cultivable landholding farmer families with valid Aadhaar seeding and completed e-KYC.",
    },
    documents: [
      { gu: "આધાર કાર્ડ (e-KYC લિંક્ડ)", en: "Aadhaar Card (e-KYC completed)" },
      { gu: "૭/૧૨ અને ૮-અ જમીન ઉતારા", en: "7/12 & 8A Land Record Extracts" },
      { gu: "બેંક પાસબુક (NPCI/DBT સક્રિય)", en: "DBT-enabled Bank Passbook" },
    ],
    applyChannel: {
      gu: "ઓનલાઇન PM-KISAN પોર્ટલ અથવા ગામના VCE / તલાટી કચેરી",
      en: "PM-KISAN Portal or Village Computer Entrepreneur (VCE) / CSC",
    },
    officialUrl: "https://pmkisan.gov.in/",
  },
  {
    id: "scheme-ikhedut",
    category: "agriculture",
    level: "state",
    title: {
      gu: "આઈ-ખેડૂત પોર્ટલ (કૃષિ અને પશુપાલન સબસિડી)",
      en: "i-Khedut Portal (Agriculture & Dairy Subsidies)",
    },
    department: {
      gu: "કૃષિ, ખેડૂત કલ્યાણ અને સહકાર વિભાગ, ગુજરાત",
      en: "Agriculture, Farmers Welfare & Co-operation Dept., Gujarat",
    },
    benefit: {
      gu: "ટપક સિંચાઈ, ટ્રેક્ટર/ખેત ઓજાર, પશુપાલન તબેલા અને ગાય-ભેંસ સહાય યોજનાઓ પર સબસિડી.",
      en: "State subsidies for micro-irrigation, farm equipment, cattle shed support, and dairy cooperative inputs.",
    },
    eligibility: {
      gu: "ગુજરાતના નોંધાયેલા ખેડૂતો, પશુપાલકો અને દૂધ મંડળી સભ્યો.",
      en: "Registered farmers, livestock keepers, and dairy cooperative members in Gujarat.",
    },
    documents: [
      { gu: "૭/૧૨, ૮-અ ઉતારા / પશુપાલક પ્રમાણપત્ર", en: "7/12 & 8A Extract or Dairy Member ID" },
      { gu: "આધાર કાર્ડ અને રેશન કાર્ડ", en: "Aadhaar Card & Ration Card" },
      { gu: "બેંક ખાતાની વિગત (IFSC સહિત)", en: "Bank Account Details with IFSC" },
    ],
    applyChannel: {
      gu: "ગ્રામ પંચાયત VCE મારફતે i-Khedut ઓનલાઇન અરજી",
      en: "Online application on i-Khedut via Village e-Gram VCE",
    },
    officialUrl: "https://ikhedut.gujarat.gov.in/",
  },
  {
    id: "scheme-pmjay",
    category: "health",
    level: "central",
    title: {
      gu: "આયુષ્માન ભારત (PM-JAY) અને મુખ્યમંત્રી અમૃતમ (MA)",
      en: "Ayushman Bharat PM-JAY & Mukhyamantri Amrutam",
    },
    department: {
      gu: "રાષ્ટ્રીય આરોગ્ય સત્તામંડળ / ગુજરાત આરોગ્ય વિભાગ",
      en: "National Health Authority / Gujarat Health Dept.",
    },
    benefit: {
      gu: "ગંભીર બીમારી, ઓપરેશન અને હોસ્પિટલ દાખલા માટે પરિવાર દીઠ વાર્ષિક કેશલેસ સારવાર કવચ.",
      en: "Cashless secondary and tertiary hospitalization coverage per eligible family at empanelled hospitals.",
    },
    eligibility: {
      gu: "SECC યાદી, NFSA રેશન કાર્ડ અથવા નિયત આવક મર્યાદા ધરાવતા પાત્ર પરિવારો.",
      en: "Eligible families under SECC database, NFSA ration cards, or applicable state income criteria.",
    },
    documents: [
      { gu: "આધાર કાર્ડ અને રેશન કાર્ડ", en: "Aadhaar Card & Ration Card" },
      { gu: "આવકનું પ્રમાણપત્ર (લાગુ પડતું હોય ત્યાં)", en: "Income Certificate (where applicable)" },
    ],
    applyChannel: {
      gu: "નજીકનું PHC / આયુષ્માન મિત્ર કેન્દ્ર અથવા e-Gram કેન્દ્ર",
      en: "Nearest PHC, Ayushman Mitra Desk, or Village e-Gram Center",
    },
    officialUrl: "https://pmjay.gov.in/",
  },
  {
    id: "scheme-pmayg",
    category: "housing",
    level: "central",
    title: {
      gu: "પ્રધાનમંત્રી આવાસ યોજના – ગ્રામીણ (PMAY-G)",
      en: "Pradhan Mantri Awas Yojana – Gramin (PMAY-G)",
    },
    department: {
      gu: "ગ્રામીણ વિકાસ મંત્રાલય / તાલુકા પંચાયત",
      en: "Ministry of Rural Development / Taluka Panchayat",
    },
    benefit: {
      gu: "કાચા ઘર અથવા ઘરવિહોણા ગ્રામીણ પરિવારોને પાકા મકાન નિર્માણ માટે હપ્તાવાર નાણાકીય સહાય.",
      en: "Stage-wise financial assistance for constructing a pucca house with basic sanitation and utility amenities.",
    },
    eligibility: {
      gu: "SECC-2011 / આવાસ+ સર્વે યાદીમાં નોંધાયેલા પાત્ર ગ્રામીણ પરિવારો.",
      en: "Eligible rural households identified in SECC / Awaas+ verification lists without a pucca home.",
    },
    documents: [
      { gu: "આધાર કાર્ડ અને જોબ કાર્ડ", en: "Aadhaar Card & MGNREGA Job Card" },
      { gu: "બેંક ખાતાની વિગત અને જમીન/રહેઠાણ પુરાવો", en: "Bank Passbook & Homestead Proof" },
    ],
    applyChannel: {
      gu: "ગ્રામ સભા યાદી ચકાસણી અને તાલુકા પંચાયત કચેરી",
      en: "Gram Sabha verification & Taluka Panchayat Office",
    },
    officialUrl: "https://pmayg.nic.in/",
  },
  {
    id: "scheme-jjm",
    category: "energy-water",
    level: "central",
    title: {
      gu: "જલ જીવન મિશન (હર ઘર જલ / વાસ્મો)",
      en: "Jal Jeevan Mission (Har Ghar Jal / WASMO)",
    },
    department: {
      gu: "જળ શક્તિ મંત્રાલય / WASMO ગુજરાત",
      en: "Ministry of Jal Shakti / WASMO Gujarat",
    },
    benefit: {
      gu: "દરેક ગ્રામીણ ઘરમાં નળ દ્વારા નિયમિત અને શુદ્ધ પીવાનું પાણી પહોંચાડવાની યોજના.",
      en: "Functional household tap connections (FHTC) delivering safe potable drinking water to rural homes.",
    },
    eligibility: {
      gu: "ગામના તમામ રહેણાંક ઘરો (પાણી સમિતિ અને ગ્રામ પંચાયત સંકલન દ્વારા).",
      en: "All rural households coordinated through the Village Pani Samiti and Gram Panchayat.",
    },
    documents: [
      { gu: "ઘરવેરાની પહોંચ / રહેઠાણ પુરાવો", en: "Property Tax Receipt / Residence Proof" },
      { gu: "આધાર કાર્ડ (પરિવારના વડાનું)", en: "Head of Household Aadhaar Card" },
    ],
    applyChannel: {
      gu: "વેજાગામ પાણી સમિતિ / ગ્રામ પંચાયત કચેરી",
      en: "Vejagam Pani Samiti / Gram Panchayat Office",
    },
    officialUrl: "https://jaljeevanmission.gov.in/",
  },
  {
    id: "scheme-suryaghar",
    category: "energy-water",
    level: "central",
    title: {
      gu: "પીએમ સૂર્ય ઘર: મફત વીજળી યોજના",
      en: "PM Surya Ghar: Muft Bijli Yojana",
    },
    department: {
      gu: "નવી અને નવીનીકરણીય ઊર્જા મંત્રાલય (MNRE)",
      en: "Ministry of New & Renewable Energy (MNRE)",
    },
    benefit: {
      gu: "ઘરની છત પર સોલાર રૂફટોપ લગાવવા માટે સીધી બેંક સબસિડી અને વીજ બિલમાં બચત.",
      en: "Direct central subsidy on residential rooftop solar installation to reduce monthly electricity bills.",
    },
    eligibility: {
      gu: "પોતાનું મકાન અને માન્ય ઘરગથ્થુ વીજ જોડાણ (PGVCL ગ્રાહક નંબર) ધરાવતા પરિવારો.",
      en: "Households owning a roof with an active domestic electricity connection (e.g. PGVCL consumer ID).",
    },
    documents: [
      { gu: "PGVCL વીજ બિલ અને આધાર કાર્ડ", en: "PGVCL Electricity Bill & Aadhaar" },
      { gu: "બેંક ખાતાની વિગત (સબસિડી માટે)", en: "Bank Account Details for Subsidy" },
    ],
    applyChannel: {
      gu: "રાષ્ટ્રીય સોલાર પોર્ટલ પર સીધી ઓનલાઇન નોંધણી",
      en: "Online registration on the PM Surya Ghar National Portal",
    },
    officialUrl: "https://pmsuryaghar.gov.in/",
  },
  {
    id: "scheme-vahlidikri",
    category: "women-employment",
    level: "state",
    title: {
      gu: "વ્હાલી દીકરી યોજના (ગુજરાત સરકાર)",
      en: "Vahli Dikri Yojana (Government of Gujarat)",
    },
    department: {
      gu: "મહિલા અને બાળ વિકાસ વિભાગ, ગુજરાત",
      en: "Women & Child Development Dept., Gujarat",
    },
    benefit: {
      gu: "દીકરીના શિક્ષણ અને સશક્તિકરણ માટે ધોરણ ૧, ધોરણ ૯ અને ૧૮ વર્ષની ઉંમરે તબક્કાવાર નાણાકીય સહાય (કુલ ₹૧,૧૦,૦૦૦).",
      en: "Milestone financial assistance (total ₹1,10,000 across Class 1, Class 9, and age 18) supporting girls' education.",
    },
    eligibility: {
      gu: "પરિવારની પ્રથમ ૩ સંતાનોમાંની દીકરી (નિયત વાર્ષિક આવક મર્યાદા અંદર).",
      en: "Daughters within eligible family birth-order and annual household income criteria in Gujarat.",
    },
    documents: [
      { gu: "દીકરીનું જન્મ પ્રમાણપત્ર", en: "Daughter's Birth Certificate" },
      { gu: "માતા-પિતાનું આધાર અને આવકનો દાખલો", en: "Parents' Aadhaar & Income Certificate" },
      { gu: "રેશન કાર્ડ અને બેંક ખાતાની વિગત", en: "Ration Card & Bank Passbook" },
    ],
    applyChannel: {
      gu: "આંગણવાડી કાર્યકર, CDPO કચેરી અથવા Digital Gujarat પોર્ટલ",
      en: "Anganwadi Worker, CDPO Office, or Digital Gujarat Portal",
    },
    officialUrl: "https://wcd.gujarat.gov.in/",
  },
  {
    id: "scheme-mgnrega",
    category: "women-employment",
    level: "central",
    title: {
      gu: "મનરેગા (MGNREGA) ગ્રામીણ રોજગાર ગેરંટી",
      en: "MGNREGA Rural Employment Guarantee",
    },
    department: {
      gu: "ગ્રામીણ વિકાસ મંત્રાલય / ગ્રામ પંચાયત",
      en: "Ministry of Rural Development / Gram Panchayat",
    },
    benefit: {
      gu: "ગામના ચેકડેમ, રસ્તા અને જળસંચય જેવા જાહેર કામોમાં ગ્રામીણ પરિવારને વર્ષના ૧૦૦ દિવસના રોજગારની ગેરંટી.",
      en: "Guarantees up to 100 days of wage employment per financial year in village water, road, and checkdam works.",
    },
    eligibility: {
      gu: "ગામના પુખ્ત વયના સભ્યો કે જેઓ શારીરિક કામ કરવા ઈચ્છુક હોય (જોબ કાર્ડ આધારિત).",
      en: "Adult residents of the Gram Panchayat willing to do unskilled manual public works (with Job Card).",
    },
    documents: [
      { gu: "આધાર કાર્ડ અને રહેઠાણ પુરાવો", en: "Aadhaar Card & Residence Proof" },
      { gu: "બેંક / પોસ્ટ ઓફિસ ખાતું", en: "Bank or Post Office Account" },
    ],
    applyChannel: {
      gu: "વેજાગામ ગ્રામ પંચાયત (તલાટી / ગ્રામ રોજગાર સેવક)",
      en: "Vejagam Gram Panchayat (Talati / Gram Rozgar Sevak)",
    },
    officialUrl: "https://nrega.nic.in/",
  },
  {
    id: "scheme-pmuy",
    category: "women-employment",
    level: "central",
    title: {
      gu: "પ્રધાનમંત્રી ઉજ્જવલા યોજના (PMUY)",
      en: "Pradhan Mantri Ujjwala Yojana (PMUY)",
    },
    department: {
      gu: "પેટ્રોલિયમ અને કુદરતી ગેસ મંત્રાલય",
      en: "Ministry of Petroleum & Natural Gas",
    },
    benefit: {
      gu: "પાત્ર ગ્રામીણ મહિલાઓને ધુમાડા રહિત સ્વચ્છ રસોઈ માટે નિઃશુલ્ક LPG ગેસ જોડાણ.",
      en: "Deposit-free LPG cooking gas connection for eligible adult women in rural households.",
    },
    eligibility: {
      gu: "LPG જોડાણ ન ધરાવતા પાત્ર ગ્રામીણ પરિવારની પુખ્ત મહિલા સભ્ય.",
      en: "Adult women from eligible rural households without an existing LPG connection.",
    },
    documents: [
      { gu: "આધાર કાર્ડ (e-KYC) અને રેશન કાર્ડ", en: "Aadhaar Card (e-KYC) & Ration Card" },
      { gu: "બેંક ખાતાની વિગત અને પાસપોર્ટ ફોટો", en: "Bank Account Details & Passport Photo" },
    ],
    applyChannel: {
      gu: "PMUY ઓનલાઇન પોર્ટલ અથવા નજીકની LPG ગેસ એજન્સી",
      en: "PMUY Portal or nearest authorized LPG distributor",
    },
    officialUrl: "https://pmuy.gov.in/",
  },
];
