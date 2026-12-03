import type {
  AuditLogEntry,
  BadgeLevel,
  OfficialTrailEntry,
  Problem,
  ProblemCategory,
  ProblemType,
} from "../types";
import { problems as staticProblems, auditLogs as staticAuditLogs } from "./index";
import {
  getSafeStorage,
  getStorageFailureCopy,
  inspectStorageCollection,
  readStorageRaw,
  readValidatedStorageArray,
  restoreStorageSnapshot,
  writeStorageJson,
} from "./storageHelpers";

export const GRIEVANCE_STORAGE_KEYS = {
  CUSTOM_PROBLEMS: "vejagam_custom_problems",
  ADMIN_PROBLEMS: "vejagam_admin_problems",
  ADMIN_LOGS: "vejagam_admin_logs",
  ENDORSED_IDS: "vejagam_endorsed_grievances",
} as const;

export const GRIEVANCES_UPDATED_EVENT = "vejagam:grievances-updated";

export interface EndorseGrievanceResult {
  ok: boolean;
  status: "endorsed" | "already_endorsed" | "not_found" | "storage_error";
  problem: Problem | null;
  message: { gu: string; en: string };
}

const VALID_CATEGORIES = new Set<ProblemCategory>([
  "water",
  "sanitation",
  "roads",
  "health",
  "education",
  "transport",
  "infrastructure",
  "connectivity",
  "other",
]);

const VALID_BADGE_LEVELS = new Set<BadgeLevel>([
  "reported",
  "verified",
  "endorsed",
  "filed",
  "funded",
  "resolved",
]);

const VALID_PROBLEM_TYPES = new Set<ProblemType>(["project", "advocacy"]);

export interface CreateGrievanceInput {
  title: { gu: string; en: string };
  category: ProblemCategory;
  type?: ProblemType;
  description: { gu: string; en: string };
  location: { lat: number; lng: number };
  affectedHouseholds?: number | null;
  affectedPeople?: number | null;
  status?: BadgeLevel;
  authority?: string;
  createdDate?: string;
  whatNeeded?: { gu: string; en: string };
  costEstimate?: string;
  evidencePhotos?: string[];
  officialTrail?: OfficialTrailEntry[];
}

export type ModerationRole =
  | "villager"
  | "sathi"
  | "moderator"
  | "panchayat"
  | "superAdmin";

export type StatusUpdateErrorCode =
  | "UNAUTHORIZED_ROLE"
  | "NOT_FOUND"
  | "NO_STATUS_CHANGE"
  | "INVALID_AUDIT_NOTE"
  | "DUPLICATE_UPDATE"
  | "STORAGE_ERROR";

export interface CreateGrievanceResult {
  ok: boolean;
  status: "created" | "storage_error";
  problem: Problem | null;
  error?: { gu: string; en: string };
  suggestion?: { gu: string; en: string };
}

export interface RolePermission {
  canUpdateStatus: boolean;
  allowedStatuses: readonly BadgeLevel[];
  label: { gu: string; en: string };
  summary: { gu: string; en: string };
}

export const MIN_AUDIT_NOTE_LENGTH = 8;

export const ROLE_PERMISSIONS: Record<ModerationRole, RolePermission> = {
  villager: {
    canUpdateStatus: false,
    allowedStatuses: [],
    label: { gu: "માત્ર અવલોકન (Read-Only)", en: "Read-Only Observer" },
    summary: {
      gu: "ગ્રામજન રોલ માત્ર કેસ અને ઓડિટ લોગ જોઈ શકે છે; સ્થિતિ બદલવાની પરવાનગી નથી.",
      en: "Villagers can inspect cases and audit logs only; status updates are restricted.",
    },
  },
  sathi: {
    canUpdateStatus: true,
    allowedStatuses: ["reported", "verified"],
    label: { gu: "સ્થળ ચકાસણી (Field Verification)", en: "Field Verification Only" },
    summary: {
      gu: "ડિજિટલ સાથી ફક્ત 'નોંધાયેલ' અને 'ચકાસાયેલ' તબક્કા વચ્ચે જ અપડેટ કરી શકે છે.",
      en: "Digital Sathi can only update cases between Reported and Verified stages.",
    },
  },
  moderator: {
    canUpdateStatus: true,
    allowedStatuses: ["reported", "verified", "endorsed", "filed"],
    label: { gu: "વહીવટી મોડરેટર (Moderation)", en: "Administrative Moderation" },
    summary: {
      gu: "મોડરેટર 'નોંધાયેલ' થી 'અરજી થયેલ' સુધી અપડેટ કરી શકે છે; 'ફંડ થયેલ' કે 'ઉકેલાયેલ' માટે પંચાયત/સુપર એડમિન જરૂરી છે.",
      en: "Moderator can update up to Filed; Funded and Resolved require Panchayat or Super Admin approval.",
    },
  },
  panchayat: {
    canUpdateStatus: true,
    allowedStatuses: ["reported", "verified", "endorsed", "filed", "funded", "resolved"],
    label: { gu: "સંપૂર્ણ પંચાયત સત્તા (Full Approval)", en: "Full Panchayat Approval" },
    summary: {
      gu: "પંચાયત એડમિન ભંડોળ અને અંતિમ ઉકેલ સહિત તમામ ૬ તબક્કા અપડેટ કરી શકે છે.",
      en: "Panchayat Admin can update all 6 lifecycle stages, including Funded and Resolved.",
    },
  },
  superAdmin: {
    canUpdateStatus: true,
    allowedStatuses: ["reported", "verified", "endorsed", "filed", "funded", "resolved"],
    label: { gu: "સંપૂર્ણ સિસ્ટમ નિયંત્રણ (Demo Full)", en: "Full System Controls (Demo)" },
    summary: {
      gu: "ડેમો સુપર એડમિન તમામ ૬ તબક્કા અપડેટ કરી શકે છે (માત્ર સ્થાનિક સિમ્યુલેશન).",
      en: "Demo Super Admin can update all 6 lifecycle stages in local simulation.",
    },
  },
};

export interface UpdateGrievanceStatusInput {
  problemId: string;
  status: BadgeLevel;
  actor: string;
  userRole: ModerationRole;
  role?: string;
  note: string;
  lang?: "gu" | "en";
}

function getStorage(): Storage | null {
  return getSafeStorage();
}

function isBilingualText(value: unknown): value is { gu: string; en: string } {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.gu === "string" && typeof record.en === "string";
}

function isValidLocation(value: unknown): value is { lat: number; lng: number } {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.lat === "number" &&
    Number.isFinite(record.lat) &&
    typeof record.lng === "number" &&
    Number.isFinite(record.lng)
  );
}

export function isValidProblem(value: unknown): value is Problem {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Record<string, unknown>;

  return (
    typeof p.id === "string" &&
    p.id.trim().length > 0 &&
    isBilingualText(p.title) &&
    typeof p.category === "string" &&
    VALID_CATEGORIES.has(p.category as ProblemCategory) &&
    typeof p.type === "string" &&
    VALID_PROBLEM_TYPES.has(p.type as ProblemType) &&
    isBilingualText(p.description) &&
    isValidLocation(p.location) &&
    (p.affectedHouseholds === null ||
      (typeof p.affectedHouseholds === "number" &&
        Number.isFinite(p.affectedHouseholds) &&
        p.affectedHouseholds >= 0)) &&
    (p.affectedPeople === null ||
      (typeof p.affectedPeople === "number" &&
        Number.isFinite(p.affectedPeople) &&
        p.affectedPeople >= 0)) &&
    typeof p.status === "string" &&
    VALID_BADGE_LEVELS.has(p.status as BadgeLevel) &&
    typeof p.authority === "string" &&
    typeof p.createdDate === "string" &&
    typeof p.meTooCount === "number" &&
    Number.isFinite(p.meTooCount) &&
    isBilingualText(p.whatNeeded) &&
    Array.isArray(p.evidencePhotos) &&
    p.evidencePhotos.every((item) => typeof item === "string" && item.trim().length > 0) &&
    Array.isArray(p.officialTrail)
  );
}

export function isValidAuditLogEntry(value: unknown): value is AuditLogEntry {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Record<string, unknown>;

  return (
    typeof entry.id === "string" &&
    entry.id.trim().length > 0 &&
    typeof entry.problemId === "string" &&
    typeof entry.problemTitle === "string" &&
    typeof entry.timestamp === "string" &&
    typeof entry.actor === "string" &&
    typeof entry.role === "string" &&
    typeof entry.action === "string" &&
    typeof entry.note === "string"
  );
}

function readValidatedArray<T>(
  key: string,
  validator: (item: unknown) => item is T
): { items: T[]; hasStoredArray: boolean } {
  const { items, hasStoredArray } = readValidatedStorageArray<T>(
    key,
    validator,
    "predicate"
  );
  return { items, hasStoredArray };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function notifyGrievanceUpdates(): void {
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    try {
      const event =
        typeof CustomEvent === "function"
          ? new CustomEvent(GRIEVANCES_UPDATED_EVENT)
          : new Event(GRIEVANCES_UPDATED_EVENT);
      window.dispatchEvent(event);
    } catch {
      // Ignore environments that restrict CustomEvent construction
    }
  }
}

function writeStorageArray<T>(key: string, items: T[]): boolean {
  return writeStorageJson(key, items).ok;
}

function restoreRawStorageValue(key: string, rawValue: string | null): void {
  restoreStorageSnapshot([[key, rawValue]]);
}

function collectKnownIds(existingProblems: Problem[]): Set<string> {
  const known = new Set<string>();
  for (const problem of staticProblems) {
    known.add(problem.id.toLowerCase());
  }
  for (const problem of existingProblems) {
    known.add(problem.id.toLowerCase());
  }
  const { items: customProblems } = readValidatedArray(
    GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS,
    isValidProblem
  );
  for (const problem of customProblems) {
    known.add(problem.id.toLowerCase());
  }
  const { items: adminProblems } = readValidatedArray(
    GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS,
    isValidProblem
  );
  for (const problem of adminProblems) {
    known.add(problem.id.toLowerCase());
  }
  return known;
}

/**
 * Generates a unique grievance ID guaranteed not to collide with static or stored records.
 */
export function generateUniqueGrievanceId(existingProblems: Problem[] = getGrievances()): string {
  const existingIds = collectKnownIds(existingProblems);
  const nextIndex = Math.max(staticProblems.length, existingProblems.length) + 1;

  for (let attempt = 0; attempt < 25; attempt++) {
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    const candidate = `p${nextIndex}-${randomPart}`;
    if (!existingIds.has(candidate.toLowerCase())) {
      return candidate;
    }
  }

  let fallbackSuffix = Date.now().toString().slice(-6);
  let candidate = `p${nextIndex}-${fallbackSuffix}`;
  let counter = 1;
  while (existingIds.has(candidate.toLowerCase())) {
    candidate = `p${nextIndex}-${fallbackSuffix}-${counter}`;
    counter++;
  }
  return candidate;
}

/**
 * Returns the unified, deduplicated list of static, citizen-submitted, and
 * admin-updated grievances while preserving existing IDs and stored records.
 */
export function getGrievances(): Problem[] {
  const { items: customProblems } = readValidatedArray(
    GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS,
    isValidProblem
  );
  const { items: adminProblems } = readValidatedArray(
    GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS,
    isValidProblem
  );

  const staticById = new Map<string, Problem>();
  for (const problem of staticProblems) {
    staticById.set(problem.id, problem);
  }

  const customById = new Map<string, Problem>();
  for (const problem of customProblems) {
    if (!customById.has(problem.id)) {
      customById.set(problem.id, problem);
    }
  }

  const adminById = new Map<string, Problem>();
  for (const problem of adminProblems) {
    if (!adminById.has(problem.id)) {
      adminById.set(problem.id, problem);
    }
  }

  const orderedIds: string[] = [];
  const seen = new Set<string>();

  // 1. Citizen-submitted grievances first (newest first, matching prior behavior)
  for (const problem of customProblems) {
    if (!staticById.has(problem.id) && !seen.has(problem.id)) {
      orderedIds.push(problem.id);
      seen.add(problem.id);
    }
  }

  // 2. Static grievances in canonical order
  for (const problem of staticProblems) {
    if (!seen.has(problem.id)) {
      orderedIds.push(problem.id);
      seen.add(problem.id);
    }
  }

  // 3. Any additional admin-only grievances
  for (const problem of adminProblems) {
    if (!seen.has(problem.id)) {
      orderedIds.push(problem.id);
      seen.add(problem.id);
    }
  }

  return orderedIds.map((id) => {
    const resolved = adminById.get(id) ?? customById.get(id) ?? staticById.get(id)!;
    return { ...resolved };
  });
}

/**
 * Looks up a single grievance by ID (case-insensitive) across unified records.
 */
export function getGrievanceById(id: string | undefined): Problem | undefined {
  if (!id) return undefined;
  const normalized = id.trim().replace(/^case\s*#?\s*/i, "").replace(/^#/, "").trim().toLowerCase();
  if (!normalized) return undefined;
  return getGrievances().find((problem) => problem.id.toLowerCase() === normalized);
}

/**
 * Persists a new citizen-submitted grievance with a centrally generated unique ID,
 * rolling back partial writes cleanly if browser storage fails or hits quota limits.
 */
export function submitGrievance(
  input: CreateGrievanceInput
): CreateGrievanceResult {
  const storage = getStorage();
  if (!storage) {
    const copy = getStorageFailureCopy("unavailable");
    return {
      ok: false,
      status: "storage_error",
      problem: null,
      error: copy.error,
      suggestion: copy.suggestion,
    };
  }

  const prevCustom = readStorageRaw(GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS);
  const prevAdmin = readStorageRaw(GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS);
  if (!prevCustom.ok || !prevAdmin.ok) {
    const copy = getStorageFailureCopy("unavailable");
    return {
      ok: false,
      status: "storage_error",
      problem: null,
      error: copy.error,
      suggestion: copy.suggestion,
    };
  }

  const existingAll = getGrievances();
  const today = new Date().toISOString().split("T")[0];
  const id = generateUniqueGrievanceId(existingAll);

  const sanitizedPhotos = (input.evidencePhotos ?? []).filter(
    (item) => typeof item === "string" && item.trim().length > 0
  );

  const newProblem: Problem = {
    id,
    title: input.title,
    category: input.category,
    type: input.type ?? "advocacy",
    description: input.description,
    location: input.location,
    affectedHouseholds: input.affectedHouseholds ?? null,
    affectedPeople: input.affectedPeople ?? null,
    status: input.status ?? "reported",
    authority: input.authority ?? "વેજાગામ ગ્રામ પંચાયત / તલાટી કચેરી",
    createdDate: input.createdDate ?? today,
    meTooCount: 1,
    whatNeeded: input.whatNeeded ?? {
      gu: "સરકારી મોડરેશન અને સ્થળ તપાસ",
      en: "Official moderation & on-ground inspection",
    },
    costEstimate: input.costEstimate,
    evidencePhotos: sanitizedPhotos,
    officialTrail: input.officialTrail ?? [
      {
        authority: "વેજાગામ નાગરિક પોર્ટલ",
        action: "સમસ્યા ઓનલાઇન નોંધાઈ",
        date: today,
        note: {
          gu: "નાગરિક દ્વારા સત્તાવાર ડિજિટલ પોર્ટલ મારફતે સબમિશન થયેલ છે.",
          en: "Digital submission recorded via official citizen portal.",
        },
      },
    ],
  };

  const customCheck = inspectStorageCollection<Problem>(
    GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS,
    isValidProblem,
    "predicate"
  );
  const adminCheck = inspectStorageCollection<Problem>(
    GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS,
    isValidProblem,
    "predicate"
  );
  if (!customCheck.safe || !adminCheck.safe) {
    const reason = !customCheck.safe
      ? customCheck.reason ?? "corrupted"
      : adminCheck.reason ?? "corrupted";
    const copy = getStorageFailureCopy(reason);
    return {
      ok: false,
      status: "storage_error",
      problem: null,
      error: copy.error,
      suggestion: copy.suggestion,
    };
  }

  const updatedCustom = [
    newProblem,
    ...customCheck.items.filter((problem) => problem.id !== newProblem.id),
  ];
  const customWrite = writeStorageJson(
    GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS,
    updatedCustom
  );
  if (!customWrite.ok) {
    const copy = getStorageFailureCopy(customWrite.reason);
    return {
      ok: false,
      status: "storage_error",
      problem: null,
      error: copy.error,
      suggestion: copy.suggestion,
    };
  }

  // Keep admin snapshot in sync if already initialized in storage
  if (adminCheck.hasStoredArray) {
    const updatedAdmin = [
      newProblem,
      ...adminCheck.items.filter((problem) => problem.id !== newProblem.id),
    ];
    const adminWrite = writeStorageJson(
      GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS,
      updatedAdmin
    );
    if (!adminWrite.ok) {
      restoreStorageSnapshot([
        [GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS, prevCustom.value],
        [GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS, prevAdmin.value],
      ]);
      const copy = getStorageFailureCopy(adminWrite.reason);
      return {
        ok: false,
        status: "storage_error",
        problem: null,
        error: copy.error,
        suggestion: copy.suggestion,
      };
    }
  }

  notifyGrievanceUpdates();
  return {
    ok: true,
    status: "created",
    problem: newProblem,
  };
}

/**
 * Creates a new citizen-submitted grievance with a centrally generated unique ID.
 * Throws if browser storage persistence fails so callers never proceed with unsaved records.
 */
export function createGrievance(input: CreateGrievanceInput): Problem {
  const result = submitGrievance(input);
  if (!result.ok || !result.problem) {
    throw new Error(result.error?.en ?? "Failed to persist grievance in localStorage");
  }
  return result.problem;
}

function tryUpdateGrievance(
  id: string,
  updates: Partial<Omit<Problem, "id">>
): { ok: boolean; problem: Problem | null; storageError?: boolean } {
  const current = getGrievances();
  const targetIndex = current.findIndex((problem) => problem.id === id);
  if (targetIndex === -1) return { ok: false, problem: null };

  const updatedProblem: Problem = {
    ...current[targetIndex],
    ...updates,
    id,
  };

  const storage = getStorage();
  if (!storage) {
    return { ok: false, problem: current[targetIndex], storageError: true };
  }

  let prevAdminRaw: string | null = null;
  let prevCustomRaw: string | null = null;
  try {
    prevAdminRaw = storage.getItem(GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS);
    prevCustomRaw = storage.getItem(GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS);
  } catch {
    return { ok: false, problem: current[targetIndex], storageError: true };
  }

  const adminCheck = inspectStorageCollection<Problem>(
    GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS,
    isValidProblem,
    "predicate"
  );
  const customCheck = inspectStorageCollection<Problem>(
    GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS,
    isValidProblem,
    "predicate"
  );
  if (!adminCheck.safe || !customCheck.safe) {
    return { ok: false, problem: current[targetIndex], storageError: true };
  }

  const updatedAll = current.map((problem) =>
    problem.id === id ? updatedProblem : problem
  );
  if (!writeStorageArray(GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS, updatedAll)) {
    return { ok: false, problem: current[targetIndex], storageError: true };
  }

  if (
    customCheck.hasStoredArray &&
    customCheck.items.some((problem) => problem.id === id)
  ) {
    const updatedCustom = customCheck.items.map((problem) =>
      problem.id === id ? updatedProblem : problem
    );
    if (!writeStorageArray(GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS, updatedCustom)) {
      restoreRawStorageValue(GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS, prevAdminRaw);
      restoreRawStorageValue(GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS, prevCustomRaw);
      return { ok: false, problem: current[targetIndex], storageError: true };
    }
  }

  return { ok: true, problem: updatedProblem };
}

/**
 * Updates an existing grievance by ID across unified storage.
 */
export function updateGrievance(
  id: string,
  updates: Partial<Omit<Problem, "id">>
): Problem | null {
  const result = tryUpdateGrievance(id, updates);
  if (!result.ok) return null;
  notifyGrievanceUpdates();
  return result.problem;
}

/**
 * Returns the list of grievance IDs already endorsed from this browser.
 */
export function getEndorsedGrievanceIds(): string[] {
  const { items } = readValidatedArray(
    GRIEVANCE_STORAGE_KEYS.ENDORSED_IDS,
    isNonEmptyString
  );
  return Array.from(new Set(items.map((entry) => entry.trim())));
}

/**
 * Checks whether the current browser has already endorsed the given grievance ID.
 */
export function hasEndorsedGrievance(id: string): boolean {
  const normalized = id.trim().toLowerCase();
  if (!normalized) return false;
  return getEndorsedGrievanceIds().some(
    (entry) => entry.toLowerCase() === normalized
  );
}

/**
 * Records a single "Me Too" endorsement per grievance from this browser,
 * synchronizing both the centralized grievance count and browser endorsement list.
 */
export function recordGrievanceEndorsement(id: string): EndorseGrievanceResult {
  const storage = getStorage();
  if (!storage) {
    return {
      ok: false,
      status: "storage_error",
      problem: null,
      message: {
        gu: "બ્રાઉઝર સ્ટોરેજ ઉપલબ્ધ નથી. તમારો ટેકો સેવ થઈ શક્યો નથી.",
        en: "Browser storage is unavailable. Your endorsement could not be saved.",
      },
    };
  }

  const target = getGrievanceById(id);
  if (!target) {
    return {
      ok: false,
      status: "not_found",
      problem: null,
      message: {
        gu: "આ ફરિયાદ રેકોર્ડ મળ્યો નથી.",
        en: "This grievance record could not be found.",
      },
    };
  }

  if (hasEndorsedGrievance(target.id)) {
    return {
      ok: false,
      status: "already_endorsed",
      problem: target,
      message: {
        gu: "આ બ્રાઉઝર પરથી તમે પહેલાથી જ આ સમસ્યાને ટેકો નોંધાવેલ છે.",
        en: "You have already endorsed this grievance from this browser.",
      },
    };
  }

  let prevAdminRaw: string | null = null;
  let prevCustomRaw: string | null = null;
  let prevEndorsedRaw: string | null = null;
  try {
    prevAdminRaw = storage.getItem(GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS);
    prevCustomRaw = storage.getItem(GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS);
    prevEndorsedRaw = storage.getItem(GRIEVANCE_STORAGE_KEYS.ENDORSED_IDS);
  } catch {
    return {
      ok: false,
      status: "storage_error",
      problem: target,
      message: {
        gu: "બ્રાઉઝર સ્ટોરેજ ઍક્સેસ થઈ શક્યું નથી. કૃપા કરીને ફરી પ્રયાસ કરો.",
        en: "Could not access browser storage. Please try again.",
      },
    };
  }

  const endorsedCheck = inspectStorageCollection<string>(
    GRIEVANCE_STORAGE_KEYS.ENDORSED_IDS,
    isNonEmptyString,
    "predicate"
  );
  if (!endorsedCheck.safe) {
    const copy = getStorageFailureCopy(endorsedCheck.reason ?? "corrupted");
    return {
      ok: false,
      status: "storage_error",
      problem: target,
      message: copy.error,
    };
  }

  const updateResult = tryUpdateGrievance(target.id, {
    meTooCount: target.meTooCount + 1,
  });

  if (!updateResult.ok || !updateResult.problem) {
    return {
      ok: false,
      status: "storage_error",
      problem: target,
      message: {
        gu: "બ્રાઉઝર સ્ટોરેજ મર્યાદાને કારણે તમારો ટેકો સેવ થઈ શક્યો નથી.",
        en: "Unable to save your endorsement due to browser storage limits or restrictions.",
      },
    };
  }

  const nextEndorsed = Array.from(
    new Set([...endorsedCheck.items.map((entry) => entry.trim()), target.id])
  );
  if (!writeStorageArray(GRIEVANCE_STORAGE_KEYS.ENDORSED_IDS, nextEndorsed)) {
    restoreRawStorageValue(GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS, prevAdminRaw);
    restoreRawStorageValue(GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS, prevCustomRaw);
    restoreRawStorageValue(GRIEVANCE_STORAGE_KEYS.ENDORSED_IDS, prevEndorsedRaw);
    return {
      ok: false,
      status: "storage_error",
      problem: target,
      message: {
        gu: "તમારા ટેકાની નોંધ સ્ટોરેજમાં સેવ થઈ શકી નથી. કૃપા કરીને ફરી પ્રયાસ કરો.",
        en: "Failed to persist endorsement status in browser storage. Please try again.",
      },
    };
  }

  notifyGrievanceUpdates();

  return {
    ok: true,
    status: "endorsed",
    problem: updateResult.problem,
    message: {
      gu: "તમારો 'મને પણ આ સમસ્યા છે' ટેકો આ બ્રાઉઝરમાં નોંધાયો છે!",
      en: "Your 'Me Too' support has been recorded in this browser (unverified local entry).",
    },
  };
}

/**
 * Increments a grievance's "Me Too" endorsement counter and persists it
 * when the browser has not already endorsed the grievance.
 */
export function endorseGrievance(id: string): Problem | null {
  const result = recordGrievanceEndorsement(id);
  return result.ok ? result.problem : null;
}

/**
 * Subscribes to both same-tab grievance/endorsement updates and cross-tab storage events.
 */
export function subscribeToGrievanceUpdates(listener: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const relevantKeys = new Set<string>(Object.values(GRIEVANCE_STORAGE_KEYS));

  const onCustomUpdate = () => {
    listener();
  };

  const onStorageChange = (event: StorageEvent) => {
    if (event.key === null || relevantKeys.has(event.key)) {
      listener();
    }
  };

  window.addEventListener(GRIEVANCES_UPDATED_EVENT, onCustomUpdate);
  window.addEventListener("storage", onStorageChange);

  return () => {
    window.removeEventListener(GRIEVANCES_UPDATED_EVENT, onCustomUpdate);
    window.removeEventListener("storage", onStorageChange);
  };
}

/**
 * Returns unified audit logs from localStorage or falls back to static logs.
 */
export function getAuditLogs(): AuditLogEntry[] {
  const { items, hasStoredArray } = readValidatedArray(
    GRIEVANCE_STORAGE_KEYS.ADMIN_LOGS,
    isValidAuditLogEntry
  );

  if (hasStoredArray) {
    return items.map((entry) => ({ ...entry }));
  }

  return staticAuditLogs.map((entry) => ({ ...entry }));
}

export function isRoleAuthorizedForTransition(
  userRole: ModerationRole,
  currentStatus: BadgeLevel,
  targetStatus: BadgeLevel
): boolean {
  const permission = ROLE_PERMISSIONS[userRole];
  if (!permission || !permission.canUpdateStatus) return false;
  return (
    permission.allowedStatuses.includes(currentStatus) &&
    permission.allowedStatuses.includes(targetStatus)
  );
}

/**
 * Validates whether a status update request satisfies role, status-change,
 * audit-note, and duplicate-guard requirements.
 */
export function validateStatusUpdate({
  userRole,
  problemId,
  status,
  note,
}: {
  userRole: ModerationRole;
  problemId: string;
  status: BadgeLevel;
  note: string;
}): { valid: true; target: Problem } | { valid: false; errorCode: StatusUpdateErrorCode } {
  const permission = ROLE_PERMISSIONS[userRole];
  if (!permission || !permission.canUpdateStatus) {
    return { valid: false, errorCode: "UNAUTHORIZED_ROLE" };
  }

  const target = getGrievanceById(problemId);
  if (!target) {
    return { valid: false, errorCode: "NOT_FOUND" };
  }

  if (!isRoleAuthorizedForTransition(userRole, target.status, status)) {
    return { valid: false, errorCode: "UNAUTHORIZED_ROLE" };
  }

  if (target.status === status) {
    return { valid: false, errorCode: "NO_STATUS_CHANGE" };
  }

  const trimmedNote = note.trim();
  if (trimmedNote.length < MIN_AUDIT_NOTE_LENGTH) {
    return { valid: false, errorCode: "INVALID_AUDIT_NOTE" };
  }

  const expectedAction = `Status: ${target.status.toUpperCase()} → ${status.toUpperCase()}`;
  const latestLog = getAuditLogs()[0];
  if (
    latestLog &&
    latestLog.problemId === target.id &&
    latestLog.action === expectedAction &&
    latestLog.note.trim().toLowerCase() === trimmedNote.toLowerCase()
  ) {
    return { valid: false, errorCode: "DUPLICATE_UPDATE" };
  }

  return { valid: true, target };
}

/**
 * Updates a grievance's status after enforcing role permissions, audit note
 * validation, and duplicate/no-op guards.
 */
export function updateGrievanceStatus({
  problemId,
  status,
  actor,
  userRole,
  role,
  note,
  lang = "en",
}: UpdateGrievanceStatusInput): {
  ok: boolean;
  errorCode?: StatusUpdateErrorCode;
  problems: Problem[];
  logs: AuditLogEntry[];
  updatedProblem: Problem | null;
} {
  const validation = validateStatusUpdate({
    userRole,
    problemId,
    status,
    note,
  });

  if (!validation.valid) {
    return {
      ok: false,
      errorCode: validation.errorCode,
      problems: getGrievances(),
      logs: getAuditLogs(),
      updatedProblem: null,
    };
  }

  const { target } = validation;
  const logsCheck = inspectStorageCollection<AuditLogEntry>(
    GRIEVANCE_STORAGE_KEYS.ADMIN_LOGS,
    isValidAuditLogEntry,
    "predicate"
  );
  const prevAdmin = readStorageRaw(GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS);
  const prevCustom = readStorageRaw(GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS);
  const prevLogs = readStorageRaw(GRIEVANCE_STORAGE_KEYS.ADMIN_LOGS);

  if (!logsCheck.safe || !prevAdmin.ok || !prevCustom.ok || !prevLogs.ok) {
    return {
      ok: false,
      errorCode: "STORAGE_ERROR",
      problems: getGrievances(),
      logs: getAuditLogs(),
      updatedProblem: null,
    };
  }

  const today = new Date().toISOString().split("T")[0];
  const updatedProblem = updateGrievance(target.id, {
    status,
    resolvedDate:
      status === "resolved" ? target.resolvedDate ?? today : undefined,
  });

  if (!updatedProblem) {
    restoreStorageSnapshot([
      [GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS, prevAdmin.value],
      [GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS, prevCustom.value],
    ]);
    return {
      ok: false,
      errorCode: "STORAGE_ERROR",
      problems: getGrievances(),
      logs: getAuditLogs(),
      updatedProblem: null,
    };
  }

  const newLog: AuditLogEntry = {
    id: `aud-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    problemId: target.id,
    problemTitle: target.title[lang],
    timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
    actor,
    role: role ?? userRole.toUpperCase(),
    action: `Status: ${target.status.toUpperCase()} → ${status.toUpperCase()}`,
    note: note.trim(),
  };

  const updatedLogs = [newLog, ...getAuditLogs()];
  if (!writeStorageArray(GRIEVANCE_STORAGE_KEYS.ADMIN_LOGS, updatedLogs)) {
    restoreStorageSnapshot([
      [GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS, prevAdmin.value],
      [GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS, prevCustom.value],
      [GRIEVANCE_STORAGE_KEYS.ADMIN_LOGS, prevLogs.value],
    ]);
    return {
      ok: false,
      errorCode: "STORAGE_ERROR",
      problems: getGrievances(),
      logs: getAuditLogs(),
      updatedProblem: null,
    };
  }

  notifyGrievanceUpdates();
  return {
    ok: true,
    problems: getGrievances(),
    logs: updatedLogs,
    updatedProblem,
  };
}

export interface AuthorityGrievanceStat {
  authority: string;
  cases: number;
  openCases: number;
  resolvedCases: number;
  avgOpenDays: number | null;
  avgResolvedDays: number | null;
}

export interface GrievanceStatistics {
  totalCases: number;
  openCases: number;
  resolvedCases: number;
  inProgressCases: number;
  statusCounts: Record<BadgeLevel, number>;
  totalEndorsements: number;
  avgResolvedDays: number | null;
  authorityStats: AuthorityGrievanceStat[];
}

function calculateDaysBetween(startIso: string, endIso: string): number | null {
  const startMs = Date.parse(startIso);
  const endMs = Date.parse(endIso);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs < startMs) {
    return null;
  }
  return Math.max(1, Math.round((endMs - startMs) / (1000 * 60 * 60 * 24)));
}

/**
 * Dynamically aggregates overall counts, stage counts, endorsements,
 * and per-authority case statistics from the centralized grievance list.
 */
export function getGrievanceStatistics(
  sourceProblems?: Problem[],
  referenceDateIso = new Date().toISOString().split("T")[0]
): GrievanceStatistics {
  const problems = sourceProblems ?? getGrievances();
  const statusCounts: Record<BadgeLevel, number> = {
    reported: 0,
    verified: 0,
    endorsed: 0,
    filed: 0,
    funded: 0,
    resolved: 0,
  };

  let openCases = 0;
  let resolvedCases = 0;
  let inProgressCases = 0;
  let totalEndorsements = 0;
  const resolvedDurations: number[] = [];

  const authorityBuckets = new Map<
    string,
    {
      authority: string;
      cases: number;
      openCases: number;
      resolvedCases: number;
      openDurations: number[];
      resolvedDurations: number[];
    }
  >();

  for (const problem of problems) {
    statusCounts[problem.status] += 1;
    totalEndorsements += Number.isFinite(problem.meTooCount)
      ? Math.max(0, problem.meTooCount)
      : 0;

    const authorityKey = problem.authority.trim() || "Gram Panchayat";
    const bucket = authorityBuckets.get(authorityKey) ?? {
      authority: authorityKey,
      cases: 0,
      openCases: 0,
      resolvedCases: 0,
      openDurations: [],
      resolvedDurations: [],
    };
    bucket.cases += 1;

    if (problem.status === "resolved") {
      resolvedCases += 1;
      bucket.resolvedCases += 1;
      if (problem.resolvedDate) {
        const days = calculateDaysBetween(problem.createdDate, problem.resolvedDate);
        if (days !== null) {
          resolvedDurations.push(days);
          bucket.resolvedDurations.push(days);
        }
      }
    } else {
      openCases += 1;
      bucket.openCases += 1;
      if (
        problem.status === "verified" ||
        problem.status === "endorsed" ||
        problem.status === "filed" ||
        problem.status === "funded"
      ) {
        inProgressCases += 1;
      }
      const openDays = calculateDaysBetween(problem.createdDate, referenceDateIso);
      if (openDays !== null) {
        bucket.openDurations.push(openDays);
      }
    }

    authorityBuckets.set(authorityKey, bucket);
  }

  const average = (values: number[]): number | null => {
    if (values.length === 0) return null;
    const sum = values.reduce((acc, val) => acc + val, 0);
    return Math.round(sum / values.length);
  };

  const authorityStats: AuthorityGrievanceStat[] = Array.from(
    authorityBuckets.values()
  )
    .map((bucket) => ({
      authority: bucket.authority,
      cases: bucket.cases,
      openCases: bucket.openCases,
      resolvedCases: bucket.resolvedCases,
      avgOpenDays: average(bucket.openDurations),
      avgResolvedDays: average(bucket.resolvedDurations),
    }))
    .sort((a, b) => b.cases - a.cases || a.authority.localeCompare(b.authority));

  return {
    totalCases: problems.length,
    openCases,
    resolvedCases,
    inProgressCases,
    statusCounts,
    totalEndorsements,
    avgResolvedDays: average(resolvedDurations),
    authorityStats,
  };
}
