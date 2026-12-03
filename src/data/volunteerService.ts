import type { VolunteerStatus, VolunteerSubmission } from "../types";
import type { ModerationRole } from "./grievanceService";
import {
  getSafeStorage,
  getStorageFailureCopy,
  inspectStorageCollection,
  readValidatedStorageArray,
  writeStorageJson,
} from "./storageHelpers";

export const VOLUNTEER_STORAGE_KEY = "vejagam_volunteers";
export const VOLUNTEERS_UPDATED_EVENT = "vejagam:volunteers-updated";

export interface BilingualOption {
  value: string;
  gu: string;
  en: string;
}

export const VOLUNTEER_SKILLS: readonly BilingualOption[] = [
  { value: "doctor", gu: "ડૉક્ટર / હેલ્થ કેમ્પ", en: "Doctor / Health Camp" },
  { value: "engineer", gu: "સિવિલ એન્જિનિયર / સર્વેક્ષક", en: "Civil Engineer / Surveyor" },
  { value: "teacher", gu: "શિક્ષક / ડિજિટલ સાક્ષરતા", en: "Teacher / Education Mentor" },
  { value: "lawyer", gu: "વકીલ (જમીન/મિલકત દસ્તાવેજ)", en: "Lawyer (Land Records Clinic)" },
  { value: "water", gu: "વોટર ટેસ્ટિંગ નિષ્ણાત", en: "Water Quality Testing" },
  { value: "solar", gu: "સોલાર અને ઇલેક્ટ્રિકલ", en: "Solar & Electrical Tech" },
  { value: "digital", gu: "ડિજિટલ સાથી ટ્રેનર", en: "Digital Sathi / Tech Trainer" },
] as const;

export const VOLUNTEER_AVAILABILITIES: readonly BilingualOption[] = [
  { value: "weekend", gu: "માત્ર શનિ-રવિ (Weekends)", en: "Weekends Only" },
  { value: "monthly", gu: "મહિને ૧ કે ૨ દિવસ (1-2 days/month)", en: "1-2 days per month" },
  { value: "remote", gu: "ઓનલાઇન / રિમોટ માર્ગદર્શન", en: "Remote / Online Advisory" },
  { value: "oncall", gu: "જરૂરિયાત મુજબ (On Call)", en: "Project-based On Call" },
] as const;

export const VOLUNTEER_STATUS_OPTIONS: readonly {
  value: VolunteerStatus;
  gu: string;
  en: string;
}[] = [
  { value: "pending", gu: "બાકી (સમીક્ષા હેઠળ)", en: "Pending Review" },
  { value: "approved", gu: "મંજૂર (Approved)", en: "Approved" },
  { value: "assigned", gu: "કાર્ય સોંપેલ (Assigned)", en: "Assigned to Project" },
  { value: "declined", gu: "અસ્વીકૃત (Declined)", en: "Declined" },
] as const;

const VALID_SKILL_VALUES = new Set(VOLUNTEER_SKILLS.map((s) => s.value));
const VALID_AVAILABILITY_VALUES = new Set(
  VOLUNTEER_AVAILABILITIES.map((a) => a.value)
);
const VALID_VOLUNTEER_STATUSES = new Set<VolunteerStatus>([
  "pending",
  "approved",
  "assigned",
  "declined",
]);

const VOLUNTEER_MANAGER_ROLES = new Set<ModerationRole>([
  "moderator",
  "panchayat",
  "superAdmin",
]);

export function canManageAdminRequests(role: ModerationRole): boolean {
  return VOLUNTEER_MANAGER_ROLES.has(role);
}

export function canManageVolunteers(role: ModerationRole): boolean {
  return canManageAdminRequests(role);
}

export function maskContactValue(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.includes("@")) {
    const [localPart, domain] = trimmed.split("@");
    const visible = localPart.length > 2 ? localPart.slice(0, 2) : localPart.slice(0, 1);
    return `${visible}***@${domain ?? "***"}`;
  }
  return maskPhoneNumber(trimmed);
}

export function getVolunteerSkillLabel(
  value: string,
  lang: "gu" | "en"
): string {
  const match = VOLUNTEER_SKILLS.find((s) => s.value === value);
  return match ? match[lang] : value || (lang === "gu" ? "સામાન્ય" : "General");
}

export function getVolunteerAvailabilityLabel(
  value: string,
  lang: "gu" | "en"
): string {
  const match = VOLUNTEER_AVAILABILITIES.find((a) => a.value === value);
  return match ? match[lang] : value;
}

export function getVolunteerStatusLabel(
  status: VolunteerStatus,
  lang: "gu" | "en"
): string {
  const match = VOLUNTEER_STATUS_OPTIONS.find((s) => s.value === status);
  return match ? match[lang] : status;
}

export function maskPhoneNumber(phone: string): string {
  const digits = normalizeVolunteerPhone(phone);
  if (digits.length >= 4) {
    return `******${digits.slice(-4)}`;
  }
  return "**********";
}

function getStorage(): Storage | null {
  return getSafeStorage();
}

function notifyVolunteerUpdates(): void {
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    try {
      const event =
        typeof CustomEvent === "function"
          ? new CustomEvent(VOLUNTEERS_UPDATED_EVENT)
          : new Event(VOLUNTEERS_UPDATED_EVENT);
      window.dispatchEvent(event);
    } catch {
      // Ignore environments where Event dispatch is restricted
    }
  }
}

export function normalizeVolunteerPhone(raw: string): string {
  const digits = raw.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91") && digits.length === 13) {
    return digits.slice(3);
  }
  if (digits.startsWith("91") && digits.length === 12) {
    return digits.slice(2);
  }
  if (digits.startsWith("0") && digits.length === 11) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidVolunteerPhone(raw: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeVolunteerPhone(raw));
}

export interface RegisterVolunteerInput {
  name: string;
  phone: string;
  skill: string;
  availability: string;
  notes?: string;
}

export type VolunteerValidationResult =
  | {
      valid: true;
      normalized: {
        name: string;
        phone: string;
        skill: string;
        availability: string;
        notes?: string;
      };
    }
  | {
      valid: false;
      error: { gu: string; en: string };
      suggestion: { gu: string; en: string };
    };

export function validateVolunteerInput(
  input: RegisterVolunteerInput
): VolunteerValidationResult {
  const trimmedName = input.name.trim();
  if (!trimmedName || trimmedName.length < 2 || trimmedName.length > 80) {
    return {
      valid: false,
      error: {
        gu: "કૃપા કરીને માન્ય પૂરું નામ (૨ થી ૮૦ અક્ષરો) દાખલ કરો.",
        en: "Please enter a valid full name (between 2 and 80 characters).",
      },
      suggestion: {
        gu: "તમારું પૂરું નામ લખો (દા.ત. ડૉ. નિલેશ પટેલ).",
        en: "Enter your full name (e.g. Dr. Nilesh Patel).",
      },
    };
  }

  if (!/[\p{L}]/u.test(trimmedName)) {
    return {
      valid: false,
      error: {
        gu: "નામમાં અક્ષરો હોવા જરૂરી છે; ફક્ત અંકો કે ચિહ્નો માન્ય નથી.",
        en: "Full name must include letters and cannot be numbers or symbols only.",
      },
      suggestion: {
        gu: "કૃપા કરીને તમારું સાચું નામ લખો.",
        en: "Please provide your actual name.",
      },
    };
  }

  if (!input.phone.trim() || !isValidVolunteerPhone(input.phone)) {
    return {
      valid: false,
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

  if (!input.skill || !VALID_SKILL_VALUES.has(input.skill)) {
    return {
      valid: false,
      error: {
        gu: "કૃપા કરીને તમારી કુશળતા અથવા કાર્યક્ષેત્ર પસંદ કરો.",
        en: "Please select your skill or expertise category.",
      },
      suggestion: {
        gu: "યાદીમાંથી તમને લાગુ પડતો વિભાગ પસંદ કરો.",
        en: "Choose your domain of expertise from the dropdown.",
      },
    };
  }

  if (!input.availability || !VALID_AVAILABILITY_VALUES.has(input.availability)) {
    return {
      valid: false,
      error: {
        gu: "કૃપા કરીને માન્ય સમય ઉપલબ્ધતા પસંદ કરો.",
        en: "Please select a valid availability schedule.",
      },
      suggestion: {
        gu: "શનિ-રવિ, માસિક કે રિમોટ વિકલ્પમાંથી એક પસંદ કરો.",
        en: "Pick one of the listed availability options.",
      },
    };
  }

  const trimmedNotes = (input.notes ?? "").trim();
  if (trimmedNotes.length > 400) {
    return {
      valid: false,
      error: {
        gu: "વિશેષ નોંધ ૪૦૦ અક્ષરોથી વધુ લાંબી હોવી ન જોઈએ.",
        en: "Notes must be 400 characters or fewer.",
      },
      suggestion: {
        gu: "કૃપા કરીને તમારો અનુભવ ટૂંકમાં લખો.",
        en: "Please summarize your experience briefly.",
      },
    };
  }

  return {
    valid: true,
    normalized: {
      name: trimmedName,
      phone: normalizeVolunteerPhone(input.phone),
      skill: input.skill,
      availability: input.availability,
      notes: trimmedNotes || undefined,
    },
  };
}

function normalizeStoredVolunteer(value: unknown): VolunteerSubmission | null {
  if (typeof value !== "object" || value === null) return null;
  const v = value as Record<string, unknown>;

  if (
    typeof v.id !== "string" ||
    v.id.trim().length === 0 ||
    typeof v.name !== "string" ||
    v.name.trim().length === 0 ||
    typeof v.phone !== "string" ||
    v.phone.trim().length === 0
  ) {
    return null;
  }

  const status: VolunteerStatus =
    typeof v.status === "string" &&
    VALID_VOLUNTEER_STATUSES.has(v.status as VolunteerStatus)
      ? (v.status as VolunteerStatus)
      : "pending";

  return {
    id: v.id.trim(),
    name: v.name.trim(),
    phone: normalizeVolunteerPhone(v.phone) || v.phone.trim(),
    skill: typeof v.skill === "string" ? v.skill : "other",
    availability: typeof v.availability === "string" ? v.availability : "weekend",
    notes: typeof v.notes === "string" && v.notes.trim() ? v.notes.trim() : undefined,
    status,
    createdDate:
      typeof v.createdDate === "string" && v.createdDate
        ? v.createdDate
        : new Date().toISOString(),
    reviewedBy:
      typeof v.reviewedBy === "string" && v.reviewedBy ? v.reviewedBy : undefined,
    reviewedDate:
      typeof v.reviewedDate === "string" && v.reviewedDate
        ? v.reviewedDate
        : undefined,
    reviewNote:
      typeof v.reviewNote === "string" && v.reviewNote.trim()
        ? v.reviewNote.trim()
        : undefined,
  };
}

function writeVolunteers(items: VolunteerSubmission[]): boolean {
  return writeStorageJson(VOLUNTEER_STORAGE_KEY, items).ok;
}

/**
 * Retrieves validated volunteer registrations from localStorage safely.
 */
export function getVolunteers(): VolunteerSubmission[] {
  return readValidatedStorageArray<VolunteerSubmission>(
    VOLUNTEER_STORAGE_KEY,
    normalizeStoredVolunteer,
    "normalizer"
  ).items;
}

export interface RegisterVolunteerResult {
  ok: boolean;
  status: "registered" | "validation_error" | "duplicate" | "storage_error";
  volunteer: VolunteerSubmission | null;
  error?: { gu: string; en: string };
  suggestion?: { gu: string; en: string };
}

/**
 * Validates and persists a new volunteer registration while preventing duplicates
 * on the same mobile number.
 */
export function registerVolunteer(
  input: RegisterVolunteerInput
): RegisterVolunteerResult {
  const validation = validateVolunteerInput(input);
  if (!validation.valid) {
    return {
      ok: false,
      status: "validation_error",
      volunteer: null,
      error: validation.error,
      suggestion: validation.suggestion,
    };
  }

  const storage = getStorage();
  if (!storage) {
    return {
      ok: false,
      status: "storage_error",
      volunteer: null,
      error: {
        gu: "બ્રાઉઝર સ્ટોરેજ ઉપલબ્ધ ન હોવાથી સ્વયંસેવક નોંધણી સેવ થઈ શકી નથી.",
        en: "Browser storage is unavailable, so your volunteer registration could not be saved.",
      },
      suggestion: {
        gu: "બ્રાઉઝર કુકીઝ/સ્ટોરેજ ચાલુ કરીને ફરી પ્રયાસ કરો.",
        en: "Enable browser local storage and try submitting again.",
      },
    };
  }

  const integrity = inspectStorageCollection(
    VOLUNTEER_STORAGE_KEY,
    normalizeStoredVolunteer,
    "normalizer"
  );
  if (!integrity.safe) {
    const copy = getStorageFailureCopy(integrity.reason ?? "corrupted");
    return {
      ok: false,
      status: "storage_error",
      volunteer: null,
      error: copy.error,
      suggestion: copy.suggestion,
    };
  }

  const existing = integrity.items;
  const duplicate = existing.find(
    (item) => normalizeVolunteerPhone(item.phone) === validation.normalized.phone
  );

  if (duplicate) {
    return {
      ok: false,
      status: "duplicate",
      volunteer: duplicate,
      error: {
        gu: `આ મોબાઈલ નંબર (${validation.normalized.phone}) થી સ્વયંસેવક નોંધણી પહેલાથી જ થયેલ છે (સ્થિતિ: ${getVolunteerStatusLabel(duplicate.status, "gu")}).`,
        en: `A volunteer application is already registered with mobile number ${validation.normalized.phone} (Status: ${getVolunteerStatusLabel(duplicate.status, "en")}).`,
      },
      suggestion: {
        gu: "એક જ મોબાઈલ નંબરથી ડુપ્લિકેટ નોંધણી માન્ય નથી.",
        en: "Duplicate registrations with the same mobile number are not allowed.",
      },
    };
  }

  const knownIds = new Set(existing.map((item) => item.id));
  let id = `vol-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
  while (knownIds.has(id)) {
    id = `vol-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  const newVolunteer: VolunteerSubmission = {
    id,
    name: validation.normalized.name,
    phone: validation.normalized.phone,
    skill: validation.normalized.skill,
    availability: validation.normalized.availability,
    notes: validation.normalized.notes,
    status: "pending",
    createdDate: new Date().toISOString(),
  };

  const nextList = [newVolunteer, ...existing];
  if (!writeVolunteers(nextList)) {
    return {
      ok: false,
      status: "storage_error",
      volunteer: null,
      error: {
        gu: "બ્રાઉઝર સ્ટોરેજ મર્યાદાને કારણે નોંધણી સેવ થઈ શકી નથી.",
        en: "Failed to save your registration due to browser storage limits or restrictions.",
      },
      suggestion: {
        gu: "કૃપા કરીને બ્રાઉઝર સ્ટોરેજ તપાસો અને ફરી પ્રયાસ કરો.",
        en: "Please check browser storage permissions and try again.",
      },
    };
  }

  notifyVolunteerUpdates();
  return {
    ok: true,
    status: "registered",
    volunteer: newVolunteer,
  };
}

export interface UpdateVolunteerStatusResult {
  ok: boolean;
  status:
    | "updated"
    | "unauthorized"
    | "not_found"
    | "no_change"
    | "invalid_status"
    | "storage_error";
  volunteer: VolunteerSubmission | null;
  volunteers: VolunteerSubmission[];
  message: { gu: string; en: string };
}

/**
 * Updates a volunteer application's status if the active admin role is authorized.
 */
export function updateVolunteerStatus({
  volunteerId,
  nextStatus,
  userRole,
  actor,
  reviewNote,
}: {
  volunteerId: string;
  nextStatus: VolunteerStatus;
  userRole: ModerationRole;
  actor: string;
  reviewNote?: string;
}): UpdateVolunteerStatusResult {
  const integrity = inspectStorageCollection(
    VOLUNTEER_STORAGE_KEY,
    normalizeStoredVolunteer,
    "normalizer"
  );
  const existing = integrity.safe ? integrity.items : getVolunteers();

  if (!canManageVolunteers(userRole)) {
    return {
      ok: false,
      status: "unauthorized",
      volunteer: null,
      volunteers: existing,
      message: {
        gu: "તમારા સક્રિય રોલ પાસે સ્વયંસેવક અરજીની સ્થિતિ બદલવાની પરવાનગી નથી.",
        en: "Your active role does not have permission to update volunteer application statuses.",
      },
    };
  }

  if (!integrity.safe) {
    const copy = getStorageFailureCopy(integrity.reason ?? "corrupted");
    return {
      ok: false,
      status: "storage_error",
      volunteer: null,
      volunteers: existing,
      message: copy.error,
    };
  }

  if (!VALID_VOLUNTEER_STATUSES.has(nextStatus)) {
    return {
      ok: false,
      status: "invalid_status",
      volunteer: null,
      volunteers: existing,
      message: {
        gu: "અમાન્ય સ્વયંસેવક સ્થિતિ પસંદ થયેલ છે.",
        en: "Invalid volunteer application status selected.",
      },
    };
  }

  const target = existing.find((item) => item.id === volunteerId);
  if (!target) {
    return {
      ok: false,
      status: "not_found",
      volunteer: null,
      volunteers: existing,
      message: {
        gu: "સ્વયંસેવક અરજી રેકોર્ડ મળ્યો નથી.",
        en: "Volunteer application record could not be found.",
      },
    };
  }

  const trimmedReviewNote = (reviewNote ?? "").trim();
  if (
    target.status === nextStatus &&
    trimmedReviewNote === (target.reviewNote ?? "")
  ) {
    return {
      ok: false,
      status: "no_change",
      volunteer: target,
      volunteers: existing,
      message: {
        gu: "પસંદ કરેલી સ્થિતિ વર્તમાન સ્થિતિ જેવી જ છે.",
        en: "Selected status matches the current volunteer status.",
      },
    };
  }

  const updatedVolunteer: VolunteerSubmission = {
    ...target,
    status: nextStatus,
    reviewedBy: actor,
    reviewedDate: new Date().toISOString().split("T")[0],
    reviewNote: trimmedReviewNote || target.reviewNote,
  };

  const nextList = existing.map((item) =>
    item.id === volunteerId ? updatedVolunteer : item
  );

  if (!writeVolunteers(nextList)) {
    return {
      ok: false,
      status: "storage_error",
      volunteer: target,
      volunteers: existing,
      message: {
        gu: "બ્રાઉઝર સ્ટોરેજમાં સ્વયંસેવક સ્થિતિ સેવ થઈ શકી નથી.",
        en: "Failed to persist volunteer status change in browser storage.",
      },
    };
  }

  notifyVolunteerUpdates();
  return {
    ok: true,
    status: "updated",
    volunteer: updatedVolunteer,
    volunteers: nextList,
    message: {
      gu: `${target.name} ની સ્થિતિ '${getVolunteerStatusLabel(nextStatus, "gu")}' તરીકે અપડેટ થઈ છે.`,
      en: `Updated ${target.name}'s application status to ${getVolunteerStatusLabel(nextStatus, "en")}.`,
    },
  };
}

/**
 * Subscribes to same-tab and cross-tab volunteer storage updates.
 */
export function subscribeToVolunteerUpdates(listener: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const onCustomUpdate = () => listener();
  const onStorageChange = (event: StorageEvent) => {
    if (event.key === null || event.key === VOLUNTEER_STORAGE_KEY) {
      listener();
    }
  };

  window.addEventListener(VOLUNTEERS_UPDATED_EVENT, onCustomUpdate);
  window.addEventListener("storage", onStorageChange);

  return () => {
    window.removeEventListener(VOLUNTEERS_UPDATED_EVENT, onCustomUpdate);
    window.removeEventListener("storage", onStorageChange);
  };
}
