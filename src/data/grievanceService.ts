import type {
  AuditLogEntry,
  BadgeLevel,
  OfficialTrailEntry,
  Problem,
  ProblemCategory,
  ProblemType,
} from "../types";
import { problems as staticProblems, auditLogs as staticAuditLogs } from "./index";

export const GRIEVANCE_STORAGE_KEYS = {
  CUSTOM_PROBLEMS: "vejagam_custom_problems",
  ADMIN_PROBLEMS: "vejagam_admin_problems",
  ADMIN_LOGS: "vejagam_admin_logs",
} as const;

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
  | "DUPLICATE_UPDATE";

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
  try {
    if (typeof window !== "undefined" && typeof window.localStorage !== "undefined") {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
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
    p.evidencePhotos.every((item) => typeof item === "string") &&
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
  const storage = getStorage();
  if (!storage) return { items: [], hasStoredArray: false };

  try {
    const raw = storage.getItem(key);
    if (!raw) return { items: [], hasStoredArray: false };
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { items: [], hasStoredArray: false };
    }
    const items = parsed.filter(validator);
    // Treat an array containing only corrupt entries as invalid stored data
    if (parsed.length > 0 && items.length === 0) {
      return { items: [], hasStoredArray: false };
    }
    return { items, hasStoredArray: true };
  } catch {
    return { items: [], hasStoredArray: false };
  }
}

function writeStorageArray<T>(key: string, items: T[]): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota or restricted-mode errors cleanly
  }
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
 * Creates a new citizen-submitted grievance with a centrally generated unique ID.
 */
export function createGrievance(input: CreateGrievanceInput): Problem {
  const existingAll = getGrievances();
  const today = new Date().toISOString().split("T")[0];
  const id = generateUniqueGrievanceId(existingAll);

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
    evidencePhotos: input.evidencePhotos ?? [],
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

  const { items: existingCustom } = readValidatedArray(
    GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS,
    isValidProblem
  );
  const updatedCustom = [
    newProblem,
    ...existingCustom.filter((problem) => problem.id !== newProblem.id),
  ];
  writeStorageArray(GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS, updatedCustom);

  // Keep admin snapshot in sync if already initialized in storage
  const { items: existingAdmin, hasStoredArray: hasAdmin } = readValidatedArray(
    GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS,
    isValidProblem
  );
  if (hasAdmin) {
    const updatedAdmin = [
      newProblem,
      ...existingAdmin.filter((problem) => problem.id !== newProblem.id),
    ];
    writeStorageArray(GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS, updatedAdmin);
  }

  return newProblem;
}

/**
 * Updates an existing grievance by ID across unified storage.
 */
export function updateGrievance(
  id: string,
  updates: Partial<Omit<Problem, "id">>
): Problem | null {
  const current = getGrievances();
  const targetIndex = current.findIndex((problem) => problem.id === id);
  if (targetIndex === -1) return null;

  const updatedProblem: Problem = {
    ...current[targetIndex],
    ...updates,
    id,
  };

  const updatedAll = current.map((problem) =>
    problem.id === id ? updatedProblem : problem
  );
  writeStorageArray(GRIEVANCE_STORAGE_KEYS.ADMIN_PROBLEMS, updatedAll);

  const { items: customProblems, hasStoredArray: hasCustom } = readValidatedArray(
    GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS,
    isValidProblem
  );
  if (hasCustom && customProblems.some((problem) => problem.id === id)) {
    const updatedCustom = customProblems.map((problem) =>
      problem.id === id ? updatedProblem : problem
    );
    writeStorageArray(GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS, updatedCustom);
  }

  return updatedProblem;
}

/**
 * Increments a grievance's "Me Too" endorsement counter and persists it.
 */
export function endorseGrievance(id: string): Problem | null {
  const target = getGrievanceById(id);
  if (!target) return null;
  return updateGrievance(id, { meTooCount: target.meTooCount + 1 });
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
  const today = new Date().toISOString().split("T")[0];
  const updatedProblem = updateGrievance(target.id, {
    status,
    resolvedDate:
      status === "resolved" ? target.resolvedDate ?? today : undefined,
  });

  if (!updatedProblem) {
    return {
      ok: false,
      errorCode: "NOT_FOUND",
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
  writeStorageArray(GRIEVANCE_STORAGE_KEYS.ADMIN_LOGS, updatedLogs);

  return {
    ok: true,
    problems: getGrievances(),
    logs: updatedLogs,
    updatedProblem,
  };
}
