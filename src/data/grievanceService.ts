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
  affectedHouseholds?: number;
  affectedPeople?: number;
  status?: BadgeLevel;
  authority?: string;
  createdDate?: string;
  whatNeeded?: { gu: string; en: string };
  costEstimate?: string;
  evidencePhotos?: string[];
  officialTrail?: OfficialTrailEntry[];
}

export interface UpdateGrievanceStatusInput {
  problemId: string;
  status: BadgeLevel;
  actor: string;
  role: string;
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
    typeof p.affectedHouseholds === "number" &&
    Number.isFinite(p.affectedHouseholds) &&
    typeof p.affectedPeople === "number" &&
    Number.isFinite(p.affectedPeople) &&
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
    affectedHouseholds: input.affectedHouseholds ?? 10,
    affectedPeople: input.affectedPeople ?? 40,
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

/**
 * Updates a grievance's status and records a corresponding audit log entry.
 */
export function updateGrievanceStatus({
  problemId,
  status,
  actor,
  role,
  note,
  lang = "en",
}: UpdateGrievanceStatusInput): {
  problems: Problem[];
  logs: AuditLogEntry[];
  updatedProblem: Problem | null;
} {
  const target = getGrievanceById(problemId);
  if (!target) {
    return {
      problems: getGrievances(),
      logs: getAuditLogs(),
      updatedProblem: null,
    };
  }

  const today = new Date().toISOString().split("T")[0];
  const updatedProblem = updateGrievance(problemId, {
    status,
    resolvedDate:
      status === "resolved" ? target.resolvedDate ?? today : undefined,
  });

  const newLog: AuditLogEntry = {
    id: `aud-${Date.now()}`,
    problemId: target.id,
    problemTitle: target.title[lang],
    timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
    actor,
    role,
    action: `Status: ${target.status.toUpperCase()} → ${status.toUpperCase()}`,
    note: note.trim(),
  };

  const updatedLogs = [newLog, ...getAuditLogs()];
  writeStorageArray(GRIEVANCE_STORAGE_KEYS.ADMIN_LOGS, updatedLogs);

  return {
    problems: getGrievances(),
    logs: updatedLogs,
    updatedProblem,
  };
}
