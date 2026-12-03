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

export interface EvidenceItem {
  id: string;
  caption: { gu: string; en: string };
  imageUrl: string;
  date: string;
  photographer: string;
  photographerRole: string;
  location: string;
}

export interface OfficialTrailEntry {
  authority: string;
  action: string;
  date: string;
  referenceNumber?: string;
  note: { gu: string; en: string };
}

export interface Problem {
  id: string;
  title: { gu: string; en: string };
  category: ProblemCategory;
  type: ProblemType;
  description: { gu: string; en: string };
  location: { lat: number; lng: number };
  affectedHouseholds: number | null;
  affectedPeople: number | null;
  status: BadgeLevel;
  authority: string;
  referenceNumber?: string;
  createdDate: string;
  resolvedDate?: string;
  meTooCount: number;
  whatNeeded: { gu: string; en: string };
  costEstimate?: string;
  evidencePhotos: string[];
  evidenceList?: EvidenceItem[];
  officialTrail: OfficialTrailEntry[];
  endorsementRef?: string;
  receivingEntity?: string;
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
  title?: { gu: string; en: string };
  text: { gu: string; en: string };
  category?: string;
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

export interface AuditLogEntry {
  id: string;
  problemId: string;
  problemTitle: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  note: string;
}

export interface LedgerItem {
  id: string;
  date: string;
  projectTitle: { gu: string; en: string };
  contributor: string;
  type: "financial" | "in-kind";
  amount: string;
  status: "received" | "allocated" | "utilized";
  purpose: { gu: string; en: string };
}

export interface BeforeAfterItem {
  id: string;
  title: { gu: string; en: string };
  category: string;
  beforeDesc: { gu: string; en: string };
  afterDesc: { gu: string; en: string };
  beforeImage: string;
  afterImage: string;
  resolvedDate: string;
  beneficiaries: number;
}

export type VolunteerStatus = "pending" | "approved" | "assigned" | "declined";

export interface VolunteerSubmission {
  id: string;
  name: string;
  phone: string;
  skill: string;
  availability: string;
  notes?: string;
  status: VolunteerStatus;
  createdDate: string;
  reviewedBy?: string;
  reviewedDate?: string;
  reviewNote?: string;
}

export interface SpeedTestRecord {
  id: string;
  operator: "Jio" | "Airtel" | "Vi" | "BSNL";
  downloadMbps: number;
  uploadMbps: number | null;
  pingMs: number;
  locationArea: string;
  date: string;
}

export type CsrRequestStatus = "new" | "reviewing" | "partnered" | "closed";

export interface CsrPartnershipRequest {
  id: string;
  orgName: string;
  orgType: string;
  areaOfInterest: string;
  budgetRange: string;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  status: CsrRequestStatus;
  createdDate: string;
  reviewedBy?: string;
  reviewedDate?: string;
  reviewNote?: string;
}

export type CorrectionRequestStatus =
  | "pending"
  | "verifying"
  | "corrected"
  | "rejected";

export interface CorrectionRequest {
  id: string;
  topic: string;
  pageUrl?: string;
  description: string;
  contactInfo?: string;
  status: CorrectionRequestStatus;
  createdDate: string;
  reviewedBy?: string;
  reviewedDate?: string;
  reviewNote?: string;
}
