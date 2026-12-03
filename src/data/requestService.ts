import type {
  CorrectionRequest,
  CorrectionRequestStatus,
  CsrPartnershipRequest,
  CsrRequestStatus,
} from "../types";
import type { ModerationRole } from "./grievanceService";
import {
  canManageAdminRequests,
  isValidVolunteerPhone,
  normalizeVolunteerPhone,
} from "./volunteerService";
import {
  getSafeStorage,
  getStorageFailureCopy,
  inspectStorageCollection,
  readValidatedStorageArray,
  writeStorageJson,
} from "./storageHelpers";

export const REQUEST_STORAGE_KEYS = {
  CSR_REQUESTS: "vejagam_csr_requests",
  CORRECTION_REQUESTS: "vejagam_correction_requests",
} as const;

export const REQUESTS_UPDATED_EVENT = "vejagam:community-requests-updated";

export const CSR_ORG_TYPES = [
  { value: "CSR Team", gu: "CSR ફાઉન્ડેશન / કોર્પોરેટ", en: "CSR Foundation / Corporate" },
  { value: "NGO", gu: "રજિસ્ટર્ડ NGO / ટ્રસ્ટ", en: "Registered NGO / Non-Profit" },
  { value: "HNI", gu: "વ્યક્તિગત દાતા (HNI)", en: "Individual Philanthropist / HNI" },
  { value: "NRI", gu: "NRI સહયોગી", en: "NRI Supporter" },
  { value: "Other", gu: "અન્ય સંસ્થા", en: "Other Entity" },
] as const;

export const CSR_BUDGET_RANGES = [
  { value: "Under ₹1 Lakh", gu: "₹૧ લાખથી ઓછું", en: "Under ₹1 Lakh (Small Aid)" },
  { value: "₹2–5 Lakhs", gu: "₹૨–૫ લાખ", en: "₹2–5 Lakhs (Solar/Water Unit)" },
  { value: "₹5–10 Lakhs", gu: "₹૫–૧૦ લાખ", en: "₹5–10 Lakhs (Smashan/Hall)" },
  { value: "Above ₹10 Lakhs", gu: "₹૧૦ લાખથી વધુ", en: "Above ₹10 Lakhs (Full Project)" },
] as const;

export const CSR_STATUS_OPTIONS: readonly {
  value: CsrRequestStatus;
  gu: string;
  en: string;
}[] = [
  { value: "new", gu: "નવી અરજી (New)", en: "New Inquiry" },
  { value: "reviewing", gu: "ચર્ચા/સમીક્ષા હેઠળ", en: "Under Review" },
  { value: "partnered", gu: "ભાગીદારી મંજૂર (Partnered)", en: "Partnered / Approved" },
  { value: "closed", gu: "બંધ કરેલ (Closed)", en: "Closed" },
] as const;

export const CORRECTION_STATUS_OPTIONS: readonly {
  value: CorrectionRequestStatus;
  gu: string;
  en: string;
}[] = [
  { value: "pending", gu: "બાકી (Pending)", en: "Pending Review" },
  { value: "verifying", gu: "ચકાસણી ચાલુ (Verifying)", en: "Verifying Source" },
  { value: "corrected", gu: "સુધારેલ (Corrected)", en: "Corrected" },
  { value: "rejected", gu: "અમાન્ય / રદ (Rejected)", en: "Rejected" },
] as const;

const VALID_CSR_STATUSES = new Set<CsrRequestStatus>([
  "new",
  "reviewing",
  "partnered",
  "closed",
]);
const VALID_CORRECTION_STATUSES = new Set<CorrectionRequestStatus>([
  "pending",
  "verifying",
  "corrected",
  "rejected",
]);
const VALID_ORG_TYPE_VALUES = new Set<string>(CSR_ORG_TYPES.map((o) => o.value));
const VALID_BUDGET_VALUES = new Set<string>(CSR_BUDGET_RANGES.map((b) => b.value));
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function getCsrStatusLabel(status: CsrRequestStatus, lang: "gu" | "en"): string {
  const match = CSR_STATUS_OPTIONS.find((s) => s.value === status);
  return match ? match[lang] : status;
}

export function getCorrectionStatusLabel(
  status: CorrectionRequestStatus,
  lang: "gu" | "en"
): string {
  const match = CORRECTION_STATUS_OPTIONS.find((s) => s.value === status);
  return match ? match[lang] : status;
}

function getStorage(): Storage | null {
  return getSafeStorage();
}

function notifyRequestUpdates(): void {
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    try {
      const event =
        typeof CustomEvent === "function"
          ? new CustomEvent(REQUESTS_UPDATED_EVENT)
          : new Event(REQUESTS_UPDATED_EVENT);
      window.dispatchEvent(event);
    } catch {
      // Ignore environments where Event dispatch is restricted
    }
  }
}

function readStoredList<T>(
  key: string,
  normalizer: (item: unknown) => T | null
): T[] {
  return readValidatedStorageArray<T>(key, normalizer, "normalizer").items;
}

function writeStoredList<T>(key: string, items: T[]): boolean {
  return writeStorageJson(key, items).ok;
}

function makeUniqueId(prefix: string, existingIds: Set<string>): string {
  let id = `${prefix}-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
  while (existingIds.has(id)) {
    id = `${prefix}-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
  }
  return id;
}

function normalizeTextKey(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, " ");
}

function normalizeCsrRecord(value: unknown): CsrPartnershipRequest | null {
  if (typeof value !== "object" || value === null) return null;
  const r = value as Record<string, unknown>;
  if (
    typeof r.id !== "string" ||
    !r.id.trim() ||
    typeof r.orgName !== "string" ||
    !r.orgName.trim() ||
    typeof r.contactName !== "string" ||
    !r.contactName.trim() ||
    typeof r.contactPhone !== "string" ||
    !r.contactPhone.trim()
  ) {
    return null;
  }

  const status: CsrRequestStatus =
    typeof r.status === "string" &&
    VALID_CSR_STATUSES.has(r.status as CsrRequestStatus)
      ? (r.status as CsrRequestStatus)
      : "new";

  return {
    id: r.id.trim(),
    orgName: r.orgName.trim(),
    orgType: typeof r.orgType === "string" ? r.orgType : "CSR Team",
    areaOfInterest:
      typeof r.areaOfInterest === "string" ? r.areaOfInterest : "water",
    budgetRange:
      typeof r.budgetRange === "string" ? r.budgetRange : "₹2–5 Lakhs",
    contactName: r.contactName.trim(),
    contactPhone: normalizeVolunteerPhone(r.contactPhone) || r.contactPhone.trim(),
    contactEmail:
      typeof r.contactEmail === "string" && r.contactEmail.trim()
        ? r.contactEmail.trim()
        : undefined,
    status,
    createdDate:
      typeof r.createdDate === "string" && r.createdDate
        ? r.createdDate
        : new Date().toISOString(),
    reviewedBy:
      typeof r.reviewedBy === "string" && r.reviewedBy ? r.reviewedBy : undefined,
    reviewedDate:
      typeof r.reviewedDate === "string" && r.reviewedDate
        ? r.reviewedDate
        : undefined,
    reviewNote:
      typeof r.reviewNote === "string" && r.reviewNote.trim()
        ? r.reviewNote.trim()
        : undefined,
  };
}

function normalizeCorrectionRecord(value: unknown): CorrectionRequest | null {
  if (typeof value !== "object" || value === null) return null;
  const r = value as Record<string, unknown>;
  if (
    typeof r.id !== "string" ||
    !r.id.trim() ||
    typeof r.topic !== "string" ||
    !r.topic.trim() ||
    typeof r.description !== "string" ||
    !r.description.trim()
  ) {
    return null;
  }

  const status: CorrectionRequestStatus =
    typeof r.status === "string" &&
    VALID_CORRECTION_STATUSES.has(r.status as CorrectionRequestStatus)
      ? (r.status as CorrectionRequestStatus)
      : "pending";

  return {
    id: r.id.trim(),
    topic: r.topic.trim(),
    pageUrl:
      typeof r.pageUrl === "string" && r.pageUrl.trim()
        ? r.pageUrl.trim()
        : undefined,
    description: r.description.trim(),
    contactInfo:
      typeof r.contactInfo === "string" && r.contactInfo.trim()
        ? r.contactInfo.trim()
        : undefined,
    status,
    createdDate:
      typeof r.createdDate === "string" && r.createdDate
        ? r.createdDate
        : new Date().toISOString(),
    reviewedBy:
      typeof r.reviewedBy === "string" && r.reviewedBy ? r.reviewedBy : undefined,
    reviewedDate:
      typeof r.reviewedDate === "string" && r.reviewedDate
        ? r.reviewedDate
        : undefined,
    reviewNote:
      typeof r.reviewNote === "string" && r.reviewNote.trim()
        ? r.reviewNote.trim()
        : undefined,
  };
}

export interface SubmitResult<T> {
  ok: boolean;
  status: "created" | "validation_error" | "duplicate" | "storage_error";
  record: T | null;
  error?: { gu: string; en: string };
  suggestion?: { gu: string; en: string };
}

export interface UpdateRequestStatusResult<T> {
  ok: boolean;
  status:
    | "updated"
    | "unauthorized"
    | "not_found"
    | "no_change"
    | "invalid_status"
    | "storage_error";
  record: T | null;
  records: T[];
  message: { gu: string; en: string };
}

export interface RegisterCsrInput {
  orgName: string;
  orgType: string;
  areaOfInterest?: string;
  budgetRange: string;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
}

export function getCsrRequests(): CsrPartnershipRequest[] {
  return readStoredList(REQUEST_STORAGE_KEYS.CSR_REQUESTS, normalizeCsrRecord);
}

export function registerCsrRequest(
  input: RegisterCsrInput
): SubmitResult<CsrPartnershipRequest> {
  const orgName = input.orgName.trim();
  const contactName = input.contactName.trim();
  const contactEmail = (input.contactEmail ?? "").trim();

  if (orgName.length < 2 || orgName.length > 100 || !/[\p{L}]/u.test(orgName)) {
    return {
      ok: false,
      status: "validation_error",
      record: null,
      error: {
        gu: "કૃપા કરીને સંસ્થા અથવા કંપનીનું માન્ય નામ (૨ થી ૧૦૦ અક્ષરો) દાખલ કરો.",
        en: "Please enter a valid organization or company name (2–100 characters).",
      },
      suggestion: {
        gu: "દા.ત. ટાટા ટ્રસ્ટ અથવા સ્થાનિક NGO નું નામ લખો.",
        en: "Example: Tata Trust / Gram Vikas Foundation.",
      },
    };
  }

  if (!VALID_ORG_TYPE_VALUES.has(input.orgType)) {
    return {
      ok: false,
      status: "validation_error",
      record: null,
      error: {
        gu: "કૃપા કરીને માન્ય સંસ્થાનો પ્રકાર પસંદ કરો.",
        en: "Please select a valid organization type.",
      },
      suggestion: {
        gu: "યાદીમાંથી CSR, NGO, HNI અથવા NRI પસંદ કરો.",
        en: "Select CSR, NGO, HNI, NRI, or Other from the dropdown.",
      },
    };
  }

  if (
    contactName.length < 2 ||
    contactName.length > 80 ||
    !/[\p{L}]/u.test(contactName)
  ) {
    return {
      ok: false,
      status: "validation_error",
      record: null,
      error: {
        gu: "કૃપા કરીને સંપર્ક વ્યક્તિનું માન્ય પૂરું નામ (ઓછામાં ઓછા ૨ અક્ષર) દાખલ કરો.",
        en: "Please enter a valid contact person name (at least 2 characters).",
      },
      suggestion: {
        gu: "પ્રતિનિધિનું નામ લખો જેનો પંચાયત ટીમ સંપર્ક કરી શકે.",
        en: "Provide the representative's full name for coordination.",
      },
    };
  }

  if (!input.contactPhone.trim() || !isValidVolunteerPhone(input.contactPhone)) {
    return {
      ok: false,
      status: "validation_error",
      record: null,
      error: {
        gu: "કૃપા કરીને માન્ય ૧૦ અંકનો ભારતીય મોબાઈલ નંબર દાખલ કરો (૬-૯ થી શરૂ થતો).",
        en: "Please enter a valid 10-digit Indian mobile number starting with 6-9.",
      },
      suggestion: {
        gu: "ઉદાહરણ: 9876543210 અથવા +91 9876543210.",
        en: "Example: 9876543210 or +91 9876543210.",
      },
    };
  }

  if (!VALID_BUDGET_VALUES.has(input.budgetRange)) {
    return {
      ok: false,
      status: "validation_error",
      record: null,
      error: {
        gu: "કૃપા કરીને અપેક્ષિત ભંડોળ શ્રેણી પસંદ કરો.",
        en: "Please select an expected budget range.",
      },
      suggestion: {
        gu: "ઉપલબ્ધ ભંડોળ શ્રેણીઓમાંથી એક પસંદ કરો.",
        en: "Pick one of the listed budget ranges.",
      },
    };
  }

  if (contactEmail && !EMAIL_REGEX.test(contactEmail)) {
    return {
      ok: false,
      status: "validation_error",
      record: null,
      error: {
        gu: "કૃપા કરીને માન્ય સત્તાવાર ઇમેઇલ સરનામું દાખલ કરો અથવા ખાલી રાખો.",
        en: "Please enter a valid official email address or leave it blank.",
      },
      suggestion: {
        gu: "ઉદાહરણ: csr@company.org",
        en: "Example: csr@company.org",
      },
    };
  }

  if (!getStorage()) {
    return {
      ok: false,
      status: "storage_error",
      record: null,
      error: {
        gu: "બ્રાઉઝર સ્ટોરેજ ઉપલબ્ધ ન હોવાથી ભાગીદારી પ્રસ્તાવ સેવ થઈ શક્યો નથી.",
        en: "Browser storage is unavailable, so your inquiry could not be saved.",
      },
      suggestion: {
        gu: "બ્રાઉઝર સ્ટોરેજ પરવાનગી ચકાસો અને ફરી પ્રયાસ કરો.",
        en: "Verify browser localStorage permissions and try again.",
      },
    };
  }

  const integrity = inspectStorageCollection(
    REQUEST_STORAGE_KEYS.CSR_REQUESTS,
    normalizeCsrRecord,
    "normalizer"
  );
  if (!integrity.safe) {
    const copy = getStorageFailureCopy(integrity.reason ?? "corrupted");
    return {
      ok: false,
      status: "storage_error",
      record: null,
      error: copy.error,
      suggestion: copy.suggestion,
    };
  }

  const normalizedPhone = normalizeVolunteerPhone(input.contactPhone);
  const normalizedOrg = normalizeTextKey(orgName);
  const existing = integrity.items;

  const duplicate = existing.find(
    (item) =>
      normalizeTextKey(item.orgName) === normalizedOrg &&
      normalizeVolunteerPhone(item.contactPhone) === normalizedPhone
  );

  if (duplicate) {
    return {
      ok: false,
      status: "duplicate",
      record: duplicate,
      error: {
        gu: `'${duplicate.orgName}' અને નંબર ${normalizedPhone} માટે ભાગીદારી પ્રસ્તાવ પહેલાથી જ નોંધાયેલ છે (સ્થિતિ: ${getCsrStatusLabel(duplicate.status, "gu")}).`,
        en: `An inquiry from '${duplicate.orgName}' with phone ${normalizedPhone} is already registered (Status: ${getCsrStatusLabel(duplicate.status, "en")}).`,
      },
      suggestion: {
        gu: "એક જ સંસ્થા અને મોબાઈલ નંબરથી ડુપ્લિકેટ પ્રસ્તાવ માન્ય નથી.",
        en: "Duplicate CSR inquiries for the same organization and phone are prevented.",
      },
    };
  }

  const newRecord: CsrPartnershipRequest = {
    id: makeUniqueId("csr", new Set(existing.map((r) => r.id))),
    orgName,
    orgType: input.orgType,
    areaOfInterest: input.areaOfInterest?.trim() || "water",
    budgetRange: input.budgetRange,
    contactName,
    contactPhone: normalizedPhone,
    contactEmail: contactEmail ? contactEmail.toLowerCase() : undefined,
    status: "new",
    createdDate: new Date().toISOString(),
  };

  if (!writeStoredList(REQUEST_STORAGE_KEYS.CSR_REQUESTS, [newRecord, ...existing])) {
    return {
      ok: false,
      status: "storage_error",
      record: null,
      error: {
        gu: "બ્રાઉઝર સ્ટોરેજ મર્યાદાને કારણે ભાગીદારી પ્રસ્તાવ સેવ થઈ શક્યો નથી.",
        en: "Failed to save partnership inquiry due to browser storage limits.",
      },
      suggestion: {
        gu: "કૃપા કરીને થોડીવાર પછી ફરી પ્રયાસ કરો.",
        en: "Please check storage settings and retry.",
      },
    };
  }

  notifyRequestUpdates();
  return { ok: true, status: "created", record: newRecord };
}

export interface RegisterCorrectionInput {
  topic: string;
  pageUrl?: string;
  description: string;
  contactInfo?: string;
}

export function getCorrectionRequests(): CorrectionRequest[] {
  return readStoredList(
    REQUEST_STORAGE_KEYS.CORRECTION_REQUESTS,
    normalizeCorrectionRecord
  );
}

export function registerCorrectionRequest(
  input: RegisterCorrectionInput
): SubmitResult<CorrectionRequest> {
  const topic = input.topic.trim();
  const description = input.description.trim();
  const pageUrl = (input.pageUrl ?? "").trim();
  const contactInfo = (input.contactInfo ?? "").trim();

  if (topic.length < 3 || topic.length > 120 || !/[\p{L}]/u.test(topic)) {
    return {
      ok: false,
      status: "validation_error",
      record: null,
      error: {
        gu: "કૃપા કરીને સુધારાનો વિષય અથવા પેજનું નામ (૩ થી ૧૨૦ અક્ષરો) દાખલ કરો.",
        en: "Please enter a valid correction topic or page reference (3–120 characters).",
      },
      suggestion: {
        gu: "દા.ત. 'વસ્તી આંકડા' અથવા 'પાણીની સમસ્યા p1'.",
        en: "Example: 'Population figures' or 'Water grievance p1'.",
      },
    };
  }

  if (pageUrl.length > 200) {
    return {
      ok: false,
      status: "validation_error",
      record: null,
      error: {
        gu: "પેજ લિંક અથવા સેક્શનનું નામ ૨૦૦ અક્ષરોથી વધુ લાંબુ હોવું ન જોઈએ.",
        en: "Page URL or section reference must be 200 characters or fewer.",
      },
      suggestion: {
        gu: "ફક્ત સંબંધિત પેજનું ટૂંકું સરનામું લખો (દા.ત. /village).",
        en: "Provide a concise path or section name (e.g. /village).",
      },
    };
  }

  if (description.length < 10 || description.length > 1000) {
    return {
      ok: false,
      status: "validation_error",
      record: null,
      error: {
        gu: "ભૂલની વિગત અને સાચી માહિતી ઓછામાં ઓછા ૧૦ અક્ષરોમાં લખવી જરૂરી છે (મહત્તમ ૧૦૦૦).",
        en: "Please describe the inaccuracy and accurate evidence in at least 10 characters (max 1000).",
      },
      suggestion: {
        gu: "કઈ માહિતી ખોટી છે અને સાચી વિગત કયા દસ્તાવેજ પર આધારિત છે તે સ્પષ્ટ લખો.",
        en: "Clarify what figure or statement needs correction and its supporting source.",
      },
    };
  }

  if (contactInfo) {
    const looksLikeEmail = contactInfo.includes("@");
    const validContact = looksLikeEmail
      ? EMAIL_REGEX.test(contactInfo)
      : isValidVolunteerPhone(contactInfo);
    if (!validContact) {
      return {
        ok: false,
        status: "validation_error",
        record: null,
        error: {
          gu: "વૈકલ્પિક સંપર્કમાં માન્ય ૧૦ અંકનો મોબાઈલ નંબર અથવા માન્ય ઇમેઇલ લખો (અથવા ખાલી રાખો).",
          en: "Optional contact must be a valid 10-digit Indian mobile number or email address (or leave blank).",
        },
        suggestion: {
          gu: "ઉદાહરણ: 9876543210 અથવા citizen@example.com.",
          en: "Example: 9876543210 or citizen@example.com.",
        },
      };
    }
  }

  if (!getStorage()) {
    return {
      ok: false,
      status: "storage_error",
      record: null,
      error: {
        gu: "બ્રાઉઝર સ્ટોરેજ ઉપલબ્ધ ન હોવાથી સુધારા વિનંતી સેવ થઈ શકી નથી.",
        en: "Browser storage is unavailable, so your correction request could not be saved.",
      },
      suggestion: {
        gu: "બ્રાઉઝર સ્ટોરેજ ચાલુ કરીને ફરી પ્રયાસ કરો.",
        en: "Enable browser localStorage and try submitting again.",
      },
    };
  }

  const integrity = inspectStorageCollection(
    REQUEST_STORAGE_KEYS.CORRECTION_REQUESTS,
    normalizeCorrectionRecord,
    "normalizer"
  );
  if (!integrity.safe) {
    const copy = getStorageFailureCopy(integrity.reason ?? "corrupted");
    return {
      ok: false,
      status: "storage_error",
      record: null,
      error: copy.error,
      suggestion: copy.suggestion,
    };
  }

  const existing = integrity.items;
  const duplicate = existing.find(
    (item) =>
      normalizeTextKey(item.topic) === normalizeTextKey(topic) &&
      normalizeTextKey(item.description) === normalizeTextKey(description)
  );

  if (duplicate) {
    return {
      ok: false,
      status: "duplicate",
      record: duplicate,
      error: {
        gu: `'${duplicate.topic}' વિષય પર આ જ સુધારા વિનંતી પહેલાથી જ નોંધાયેલ છે (સ્થિતિ: ${getCorrectionStatusLabel(duplicate.status, "gu")}).`,
        en: `An identical correction request for '${duplicate.topic}' is already submitted (Status: ${getCorrectionStatusLabel(duplicate.status, "en")}).`,
      },
      suggestion: {
        gu: "એક જ વિનંતી વારંવાર સબમિટ કરવી ટાળો.",
        en: "Avoid submitting duplicate correction requests.",
      },
    };
  }

  const normalizedContact = contactInfo
    ? contactInfo.includes("@")
      ? contactInfo.toLowerCase()
      : normalizeVolunteerPhone(contactInfo)
    : undefined;

  const newRecord: CorrectionRequest = {
    id: makeUniqueId("corr", new Set(existing.map((r) => r.id))),
    topic,
    pageUrl: pageUrl || undefined,
    description,
    contactInfo: normalizedContact,
    status: "pending",
    createdDate: new Date().toISOString(),
  };

  if (
    !writeStoredList(REQUEST_STORAGE_KEYS.CORRECTION_REQUESTS, [
      newRecord,
      ...existing,
    ])
  ) {
    return {
      ok: false,
      status: "storage_error",
      record: null,
      error: {
        gu: "બ્રાઉઝર સ્ટોરેજ મર્યાદાને કારણે સુધારા વિનંતી સેવ થઈ શકી નથી.",
        en: "Failed to save correction request due to browser storage limits.",
      },
      suggestion: {
        gu: "કૃપા કરીને થોડીવાર પછી ફરી પ્રયાસ કરો.",
        en: "Please check storage settings and retry.",
      },
    };
  }

  notifyRequestUpdates();
  return { ok: true, status: "created", record: newRecord };
}

function updatePersistedRequestStatus<
  T extends {
    id: string;
    status: S;
    reviewedBy?: string;
    reviewedDate?: string;
    reviewNote?: string;
  },
  S extends string,
>({
  storageKey,
  normalizer,
  validStatuses,
  existing,
  requestId,
  nextStatus,
  userRole,
  actor,
  reviewNote,
  formatLabel,
  entityTitle,
}: {
  storageKey: string;
  normalizer: (value: unknown) => T | null;
  validStatuses: Set<S>;
  existing: T[];
  requestId: string;
  nextStatus: S;
  userRole: ModerationRole;
  actor: string;
  reviewNote?: string;
  formatLabel: (status: S, lang: "gu" | "en") => string;
  entityTitle: (item: T) => string;
}): UpdateRequestStatusResult<T> {
  if (!canManageAdminRequests(userRole)) {
    return {
      ok: false,
      status: "unauthorized",
      record: null,
      records: existing,
      message: {
        gu: "તમારા સક્રિય રોલ પાસે અરજીની સ્થિતિ બદલવાની પરવાનગી નથી.",
        en: "Your active role does not have permission to update request statuses.",
      },
    };
  }

  const integrity = inspectStorageCollection<T>(
    storageKey,
    normalizer,
    "normalizer"
  );
  if (!integrity.safe) {
    const copy = getStorageFailureCopy(integrity.reason ?? "corrupted");
    return {
      ok: false,
      status: "storage_error",
      record: null,
      records: existing,
      message: copy.error,
    };
  }

  if (!validStatuses.has(nextStatus)) {
    return {
      ok: false,
      status: "invalid_status",
      record: null,
      records: existing,
      message: {
        gu: "અમાન્ય સ્થિતિ પસંદ થયેલ છે.",
        en: "Invalid status selected.",
      },
    };
  }

  const target = existing.find((item) => item.id === requestId);
  if (!target) {
    return {
      ok: false,
      status: "not_found",
      record: null,
      records: existing,
      message: {
        gu: "વિનંતી રેકોર્ડ મળ્યો નથી.",
        en: "Request record could not be found.",
      },
    };
  }

  const trimmedNote = (reviewNote ?? "").trim();
  if (target.status === nextStatus && trimmedNote === (target.reviewNote ?? "")) {
    return {
      ok: false,
      status: "no_change",
      record: target,
      records: existing,
      message: {
        gu: "પસંદ કરેલી સ્થિતિ અને નોંધ વર્તમાન સ્થિતિ જેવી જ છે.",
        en: "Selected status and note match the current state.",
      },
    };
  }

  const updatedRecord: T = {
    ...target,
    status: nextStatus,
    reviewedBy: actor,
    reviewedDate: new Date().toISOString().split("T")[0],
    reviewNote: trimmedNote || target.reviewNote,
  };

  const nextList = existing.map((item) =>
    item.id === requestId ? updatedRecord : item
  );

  if (!writeStoredList(storageKey, nextList)) {
    return {
      ok: false,
      status: "storage_error",
      record: target,
      records: existing,
      message: {
        gu: "બ્રાઉઝર સ્ટોરેજમાં સ્થિતિ ફેરફાર સેવ થઈ શક્યો નથી.",
        en: "Failed to persist status change in browser storage.",
      },
    };
  }

  notifyRequestUpdates();
  return {
    ok: true,
    status: "updated",
    record: updatedRecord,
    records: nextList,
    message: {
      gu: `'${entityTitle(target)}' ની સ્થિતિ '${formatLabel(nextStatus, "gu")}' તરીકે અપડેટ થઈ છે.`,
      en: `Updated '${entityTitle(target)}' status to ${formatLabel(nextStatus, "en")}.`,
    },
  };
}

export function updateCsrRequestStatus({
  requestId,
  nextStatus,
  userRole,
  actor,
  reviewNote,
}: {
  requestId: string;
  nextStatus: CsrRequestStatus;
  userRole: ModerationRole;
  actor: string;
  reviewNote?: string;
}): UpdateRequestStatusResult<CsrPartnershipRequest> {
  return updatePersistedRequestStatus<CsrPartnershipRequest, CsrRequestStatus>({
    storageKey: REQUEST_STORAGE_KEYS.CSR_REQUESTS,
    normalizer: normalizeCsrRecord,
    validStatuses: VALID_CSR_STATUSES,
    existing: getCsrRequests(),
    requestId,
    nextStatus,
    userRole,
    actor,
    reviewNote,
    formatLabel: getCsrStatusLabel,
    entityTitle: (item) => item.orgName,
  });
}

export function updateCorrectionRequestStatus({
  requestId,
  nextStatus,
  userRole,
  actor,
  reviewNote,
}: {
  requestId: string;
  nextStatus: CorrectionRequestStatus;
  userRole: ModerationRole;
  actor: string;
  reviewNote?: string;
}): UpdateRequestStatusResult<CorrectionRequest> {
  return updatePersistedRequestStatus<CorrectionRequest, CorrectionRequestStatus>({
    storageKey: REQUEST_STORAGE_KEYS.CORRECTION_REQUESTS,
    normalizer: normalizeCorrectionRecord,
    validStatuses: VALID_CORRECTION_STATUSES,
    existing: getCorrectionRequests(),
    requestId,
    nextStatus,
    userRole,
    actor,
    reviewNote,
    formatLabel: getCorrectionStatusLabel,
    entityTitle: (item) => item.topic,
  });
}

export function subscribeToCommunityRequests(listener: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const relevantKeys = new Set<string>(Object.values(REQUEST_STORAGE_KEYS));
  const onCustomUpdate = () => listener();
  const onStorageChange = (event: StorageEvent) => {
    if (event.key === null || relevantKeys.has(event.key)) {
      listener();
    }
  };

  window.addEventListener(REQUESTS_UPDATED_EVENT, onCustomUpdate);
  window.addEventListener("storage", onStorageChange);

  return () => {
    window.removeEventListener(REQUESTS_UPDATED_EVENT, onCustomUpdate);
    window.removeEventListener("storage", onStorageChange);
  };
}
