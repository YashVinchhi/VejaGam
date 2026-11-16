export type BadgeLevel =
  | "reported"
  | "verified"
  | "endorsed"
  | "filed"
  | "funded"
  | "resolved";

export type ProblemType = "project" | "advocacy";

export type ProblemCategory =
  | "water"
  | "sanitation"
  | "roads"
  | "health"
  | "education"
  | "transport"
  | "infrastructure"
  | "connectivity"
  | "other";

export interface Problem {
  id: string;
  title: { gu: string; en: string };
  category: ProblemCategory;
  type: ProblemType;
  description: { gu: string; en: string };
  location: { lat: number; lng: number };
  affectedHouseholds: number;
  affectedPeople: number;
  status: BadgeLevel;
  authority: string;
  referenceNumber?: string;
  createdDate: string;
  resolvedDate?: string;
  meTooCount: number;
  whatNeeded: { gu: string; en: string };
  costEstimate?: string;
  evidencePhotos: string[];
  officialTrail: OfficialTrailEntry[];
}

export interface OfficialTrailEntry {
  authority: string;
  action: string;
  date: string;
  referenceNumber?: string;
  note: { gu: string; en: string };
}

export interface Project {
  id: string;
  problemId: string;
  title: { gu: string; en: string };
  outcome: { gu: string; en: string };
  beneficiaries: number;
  costRange: string;
  fundedPercent: number;
  timeline: string;
  implementingPartner: string;
  status: BadgeLevel;
}

export interface Update {
  id: string;
  date: string;
  text: { gu: string; en: string };
  relatedProblemId?: string;
}

export interface VillageStats {
  population: number;
  households: number;
  area: string;
  distanceRajkot: string;
  openProblems: number;
  resolvedProblems: number;
  source: string;
  asOfDate: string;
}
