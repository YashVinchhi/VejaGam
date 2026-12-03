export interface DocumentChecklistItem {
  id: string;
  label: { gu: string; en: string };
  note?: { gu: string; en: string };
}

export interface ServiceDocumentChecklist {
  id: string;
  serviceName: { gu: string; en: string };
  issuingDesk: { gu: string; en: string };
  sla: { gu: string; en: string };
  portalUrl?: string;
  items: DocumentChecklistItem[];
}

export const serviceDocumentChecklists: ServiceDocumentChecklist[] = [
  {
    id: "doc-birth-death",
    serviceName: {
      gu: "જન્મ / મરણ નોંધણી પ્રમાણપત્ર",
      en: "Birth / Death Registration Certificate",
    },
    issuingDesk: {
      gu: "વેજાગામ ગ્રામ પંચાયત (તલાટી-કમ-મંત્રી / e-Gram)",
      en: "Vejagam Gram Panchayat (Talati-cum-Mantri / e-Gram)",
    },
    sla: { gu: "૩ કામકાજના દિવસો", en: "3 Working Days" },
    portalUrl: "https://eolakh.gujarat.gov.in/",
    items: [
      {
        id: "bd-1",
        label: {
          gu: "હોસ્પિટલ ડિસ્ચાર્જ સ્લિપ અથવા ડૉક્ટરનું પ્રમાણપત્ર (ફોર્મ ૧ / ૨)",
          en: "Hospital discharge summary or medical certificate (Form 1 / 2)",
        },
      },
      {
        id: "bd-2",
        label: {
          gu: "માતા-પિતા અથવા અરજદારનું આધાર કાર્ડ (નકલ)",
          en: "Copy of parents' or applicant's Aadhaar Card",
        },
      },
      {
        id: "bd-3",
        label: {
          gu: "પરિવારના રેશન કાર્ડની નકલ / રહેઠાણ પુરાવો",
          en: "Family Ration Card copy / local residence proof",
        },
      },
      {
        id: "bd-4",
        label: {
          gu: "૨૧ દિવસ પછીની નોંધણી હોય તો સોગંદનામું / નિયત વિલંબ મંજૂરી",
          en: "Affidavit / delayed registration approval if reported after 21 days",
        },
        note: {
          gu: "૨૧ દિવસની અંદર નોંધણી કરાવવી નિઃશુલ્ક અને સરળ રહે છે.",
          en: "Registration within 21 days is free and processed smoothly.",
        },
      },
    ],
  },
  {
    id: "doc-property-tax",
    serviceName: {
      gu: "ઘરવેરાની પહોંચ અને મિલકત આકારણી NOC",
      en: "Property Tax Receipt & House Assessment NOC",
    },
    issuingDesk: {
      gu: "વેજાગામ ગ્રામ પંચાયત કચેરી (તલાટી કચેરી)",
      en: "Vejagam Gram Panchayat Office (Talati Desk)",
    },
    sla: { gu: "તાત્કાલિક / ૨૪ કલાક", en: "Immediate / 24 Hours" },
    items: [
      {
        id: "pt-1",
        label: {
          gu: "અગાઉના વર્ષની ઘરવેરા/પાણીવેરાની પહોંચ",
          en: "Previous year's house/water tax receipt",
        },
      },
      {
        id: "pt-2",
        label: {
          gu: "મિલકત માલિકનું આધાર કાર્ડ",
          en: "Property owner's Aadhaar Card",
        },
      },
      {
        id: "pt-3",
        label: {
          gu: "મિલ્કત રજિસ્ટર (આકારણી) નંબર અથવા દસ્તાવેજ નકલ",
          en: "Assessment register number or sale/inheritance deed copy",
        },
      },
    ],
  },
  {
    id: "doc-land-record",
    serviceName: {
      gu: "૭/૧૨ અને ૮-અ જમીન ઉતારા (e-Dhara / AnyROR)",
      en: "7/12 & 8A Land Record Extracts (AnyROR)",
    },
    issuingDesk: {
      gu: "ગામનું e-Gram કેન્દ્ર (VCE) / તાલુકા e-Dhara કેન્દ્ર",
      en: "Village e-Gram Center (VCE) / Taluka e-Dhara",
    },
    sla: { gu: "તાત્કાલિક (ડિજિટલ નકલ)", en: "Immediate (Digital Printout)" },
    portalUrl: "https://anyror.gujarat.gov.in/",
    items: [
      {
        id: "lr-1",
        label: {
          gu: "ગામનું નામ, તાલુકો (રાજકોટ) અને જમીનનો સર્વે નંબર / ખાતા નંબર",
          en: "Village name, Taluka (Rajkot), and Survey / Khata number",
        },
      },
      {
        id: "lr-2",
        label: {
          gu: "ખાતેદારનું આધાર કાર્ડ (પ્રમાણિત નકલ માટે)",
          en: "Khatedar's Aadhaar Card (for certified extract)",
        },
      },
      {
        id: "lr-3",
        label: {
          gu: "નજીવી નિયત સરકારી ફી (e-Gram રસીદ સહિત)",
          en: "Nominal statutory printout fee with e-Gram receipt",
        },
      },
    ],
  },
  {
    id: "doc-income",
    serviceName: {
      gu: "આવકનું પ્રમાણપત્ર (Digital Gujarat)",
      en: "Income Certificate (Digital Gujarat)",
    },
    issuingDesk: {
      gu: "e-Gram કેન્દ્ર (ગામ) / મામલતદાર જન સેવા કેન્દ્ર",
      en: "Village e-Gram Center / Mamlatdar Jan Seva Kendra",
    },
    sla: { gu: "૭ થી ૧૫ દિવસ (ચકાસણી આધારિત)", en: "7–15 Days (Subject to Verification)" },
    portalUrl: "https://www.digitalgujarat.gov.in/",
    items: [
      {
        id: "ic-1",
        label: {
          gu: "અરજદારનું આધાર કાર્ડ અને પાસપોર્ટ સાઇઝ ફોટો",
          en: "Applicant's Aadhaar Card & passport-size photograph",
        },
      },
      {
        id: "ic-2",
        label: {
          gu: "રેશન કાર્ડ અને વીજ બિલ / વેરા પહોંચ",
          en: "Ration Card & electricity bill / tax receipt",
        },
      },
      {
        id: "ic-3",
        label: {
          gu: "તલાટી-કમ-મંત્રી દ્વારા તૈયાર થતું આવક પંચનામું / સ્વ-ઘોષણા",
          en: "Talati income panchnama / signed self-declaration form",
        },
      },
    ],
  },
  {
    id: "doc-water-tap",
    serviceName: {
      gu: "નવું ઘરગથ્થુ નળ જોડાણ (પાણી સમિતિ)",
      en: "New Household Drinking Water Tap Connection",
    },
    issuingDesk: {
      gu: "વેજાગામ પાણી સમિતિ / ગ્રામ પંચાયત કચેરી",
      en: "Vejagam Pani Samiti / Gram Panchayat Office",
    },
    sla: { gu: "૭ કામકાજના દિવસો (તકનીકી તપાસ પછી)", en: "7 Working Days (Post Inspection)" },
    items: [
      {
        id: "wt-1",
        label: {
          gu: "પરિવારના વડાનું આધાર કાર્ડ",
          en: "Head of household Aadhaar Card",
        },
      },
      {
        id: "wt-2",
        label: {
          gu: "ચાલુ વર્ષની ઘરવેરા પહોંચ (બાકી વેરા વિના)",
          en: "Current year's paid property tax receipt",
        },
      },
      {
        id: "wt-3",
        label: {
          gu: "પાણી સમિતિ જોડાણ અરજી ફોર્મ",
          en: "Signed Pani Samiti tap connection request form",
        },
      },
    ],
  },
];
