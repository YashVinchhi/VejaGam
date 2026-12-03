import { describe, it, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

function createMockStorage() {
  const store = new Map();
  let failNextSetError = null;
  let throwOnGet = false;

  return {
    get length() {
      return store.size;
    },
    key(index) {
      return Array.from(store.keys())[index] ?? null;
    },
    getItem(k) {
      if (throwOnGet) throw new Error("Storage disabled");
      return store.has(k) ? store.get(k) : null;
    },
    setItem(k, v) {
      if (failNextSetError) {
        const err = failNextSetError;
        failNextSetError = null;
        throw err;
      }
      store.set(k, String(v));
    },
    removeItem(k) {
      store.delete(k);
    },
    clear() {
      failNextSetError = null;
      throwOnGet = false;
      store.clear();
    },
    _failNextWrite(err) {
      failNextSetError = err;
    },
    _setThrowOnGet(flag) {
      throwOnGet = flag;
    },
  };
}

const mockStorage = createMockStorage();

globalThis.localStorage = mockStorage;
globalThis.window = {
  localStorage: mockStorage,
  location: { origin: "https://vejagam.example", pathname: "/", href: "https://vejagam.example/" },
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => true,
};

let vite;
let storageHelpers;
let grievanceService;
let volunteerService;
let requestService;

before(async () => {
  vite = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "silent",
  });
  storageHelpers = await vite.ssrLoadModule("/src/data/storageHelpers.ts");
  grievanceService = await vite.ssrLoadModule("/src/data/grievanceService.ts");
  volunteerService = await vite.ssrLoadModule("/src/data/volunteerService.ts");
  requestService = await vite.ssrLoadModule("/src/data/requestService.ts");
});

after(async () => {
  await vite?.close();
});

beforeEach(() => {
  mockStorage.clear();
});

describe("storageHelpers", () => {
  it("detects full corruption, partial corruption, and quota exceeded safely", () => {
    const isStringItem = (x) => typeof x === "string";

    assert.equal(
      storageHelpers.inspectStorageCollection("k_missing", isStringItem).safe,
      true
    );

    mockStorage.setItem("k_corrupt", "{bad-json");
    const corrupt = storageHelpers.inspectStorageCollection("k_corrupt", isStringItem);
    assert.equal(corrupt.safe, false);
    assert.equal(corrupt.reason, "corrupted");

    mockStorage.setItem("k_partial", JSON.stringify(["ok", 123]));
    const partial = storageHelpers.inspectStorageCollection("k_partial", isStringItem);
    assert.equal(partial.safe, true);
    assert.equal(partial.hasPartialCorruption, true);
    assert.deepEqual(partial.items, ["ok"]);
    assert.equal(mockStorage.getItem("k_partial_corrupt_backup"), JSON.stringify(["ok", 123]));

    const quotaErr = new Error("Storage quota exceeded");
    quotaErr.name = "QuotaExceededError";
    mockStorage._failNextWrite(quotaErr);
    const writeRes = storageHelpers.writeStorageJson("k_quota", { ok: true });
    assert.deepEqual(writeRes, { ok: false, reason: "quota_exceeded" });
  });
});

describe("grievanceService", () => {
  it("submits unique grievances, tracks IDs, and prevents duplicate browser endorsements", () => {
    const baseline = grievanceService.getGrievances();
    const initialCount = baseline.length;

    const first = grievanceService.submitGrievance({
      title: { gu: "રોડ મરામત", en: "Road Repair Needed" },
      category: "roads",
      description: {
        gu: "શાળા પાસેનો મુખ્ય રસ્તો ચોમાસામાં ખરાબ થયો છે.",
        en: "Main road near school deteriorated during rains.",
      },
      location: { lat: 22.271, lng: 70.822 },
      affectedHouseholds: null,
      affectedPeople: null,
    });
    const second = grievanceService.submitGrievance({
      title: { gu: "પાણી લીકેજ", en: "Water Pipeline Leak" },
      category: "water",
      description: {
        gu: "મુખ્ય પાઇપલાઇનમાંથી પાણી વહી રહ્યું છે.",
        en: "Main drinking water pipe is leaking near the square.",
      },
      location: { lat: 22.272, lng: 70.823 },
      affectedHouseholds: 18,
      affectedPeople: 80,
    });

    assert.equal(first.ok, true);
    assert.equal(second.ok, true);
    assert.notEqual(first.problem.id, second.problem.id);
    assert.equal(first.problem.affectedHouseholds, null);
    assert.equal(grievanceService.getGrievances().length, initialCount + 2);

    const lookedUp = grievanceService.getGrievanceById(`  ${first.problem.id.toUpperCase()}  `);
    assert.equal(lookedUp?.id, first.problem.id);
    assert.equal(grievanceService.getGrievanceById("unknown-999"), undefined);

    const endorse1 = grievanceService.recordGrievanceEndorsement("p1");
    assert.equal(endorse1.ok, true);
    assert.equal(endorse1.status, "endorsed");

    const endorseDup = grievanceService.recordGrievanceEndorsement("p1");
    assert.equal(endorseDup.ok, false);
    assert.equal(endorseDup.status, "already_endorsed");
  });

  it("enforces role permissions, audit notes, and dynamic statistics", () => {
    const beforeStats = grievanceService.getGrievanceStatistics();

    // Read-only villager cannot update status
    const villagerDenied = grievanceService.updateGrievanceStatus({
      problemId: "p1",
      status: "resolved",
      actor: "Demo (villager)",
      userRole: "villager",
      note: "Trying to resolve as villager",
    });
    assert.equal(villagerDenied.ok, false);
    assert.equal(villagerDenied.errorCode, "UNAUTHORIZED_ROLE");

    // Digital Sathi cannot update to resolved
    const sathiDenied = grievanceService.updateGrievanceStatus({
      problemId: "p1",
      status: "resolved",
      actor: "Demo (sathi)",
      userRole: "sathi",
      note: "Trying to resolve beyond scope",
    });
    assert.equal(sathiDenied.ok, false);
    assert.equal(sathiDenied.errorCode, "UNAUTHORIZED_ROLE");

    // Short audit note rejected even for Panchayat Admin
    const shortNote = grievanceService.updateGrievanceStatus({
      problemId: "p4",
      status: "resolved",
      actor: "Demo (panchayat)",
      userRole: "panchayat",
      note: "ok",
    });
    assert.equal(shortNote.ok, false);
    assert.equal(shortNote.errorCode, "INVALID_AUDIT_NOTE");

    // Valid Panchayat Admin update persists & increments dynamic resolved stats
    const updated = grievanceService.updateGrievanceStatus({
      problemId: "p4",
      status: "resolved",
      actor: "Demo (panchayat)",
      userRole: "panchayat",
      note: "Gram Panchayat resolution #2026/12 drainage work completed.",
    });
    assert.equal(updated.ok, true);
    assert.equal(updated.updatedProblem?.status, "resolved");

    const afterStats = grievanceService.getGrievanceStatistics();
    assert.equal(afterStats.resolvedCases, beforeStats.resolvedCases + 1);
    assert.equal(afterStats.openCases, beforeStats.openCases - 1);
  });

  it("preserves corrupted grievance storage without overwriting data", () => {
    const corrupt = "{corrupt-custom-json";
    mockStorage.setItem(grievanceService.GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS, corrupt);

    const res = grievanceService.submitGrievance({
      title: { gu: "ટેસ્ટ", en: "Test" },
      category: "water",
      description: { gu: "વર્ણન ટેસ્ટ", en: "Description test entry" },
      location: { lat: 22.27, lng: 70.82 },
    });
    assert.equal(res.ok, false);
    assert.equal(res.status, "storage_error");
    assert.equal(
      mockStorage.getItem(grievanceService.GRIEVANCE_STORAGE_KEYS.CUSTOM_PROBLEMS),
      corrupt
    );
  });
});

describe("volunteerService & requestService", () => {
  it("validates volunteers, blocks duplicates, and enforces review roles", () => {
    const invalid = volunteerService.registerVolunteer({
      name: "A",
      phone: "123",
      skill: "doctor",
      availability: "weekend",
    });
    assert.equal(invalid.ok, false);
    assert.equal(invalid.status, "validation_error");

    const reg = volunteerService.registerVolunteer({
      name: "Dr. Patel",
      phone: "9876543210",
      skill: "doctor",
      availability: "weekend",
      notes: "Available on Sundays",
    });
    assert.equal(reg.ok, true);
    assert.equal(reg.volunteer.status, "pending");

    const dup = volunteerService.registerVolunteer({
      name: "Dr. Patel",
      phone: "9876543210",
      skill: "doctor",
      availability: "weekend",
    });
    assert.equal(dup.ok, false);
    assert.equal(dup.status, "duplicate");

    const denied = volunteerService.updateVolunteerStatus({
      volunteerId: reg.volunteer.id,
      nextStatus: "approved",
      userRole: "villager",
      actor: "Demo (villager)",
    });
    assert.equal(denied.ok, false);
    assert.equal(denied.status, "unauthorized");

    const approved = volunteerService.updateVolunteerStatus({
      volunteerId: reg.volunteer.id,
      nextStatus: "approved",
      userRole: "panchayat",
      actor: "Demo (panchayat)",
      reviewNote: "Verified license details",
    });
    assert.equal(approved.ok, true);
    assert.equal(approved.volunteer?.status, "approved");
    assert.equal(volunteerService.maskContactValue("9876543210"), "******3210");
  });

  it("handles CSR partnership and correction workflows with validation and permissions", () => {
    const csr = requestService.registerCsrRequest({
      orgName: "Saurashtra Water Trust",
      orgType: "NGO",
      areaOfInterest: "p2",
      budgetRange: "₹2–5 Lakhs",
      contactName: "Meera Shah",
      contactEmail: "meera@watertrust.org",
      contactPhone: "9825098250",
    });
    assert.equal(csr.ok, true);
    assert.equal(csr.record.status, "new");

    const csrDup = requestService.registerCsrRequest({
      orgName: "Saurashtra Water Trust",
      orgType: "NGO",
      areaOfInterest: "p2",
      budgetRange: "₹2–5 Lakhs",
      contactName: "Meera Shah",
      contactEmail: "meera@watertrust.org",
      contactPhone: "9825098250",
    });
    assert.equal(csrDup.ok, false);
    assert.equal(csrDup.status, "duplicate");

    const corr = requestService.registerCorrectionRequest({
      topic: "Village Area Baseline",
      pageUrl: "/village",
      description: "Please verify hectare equivalent in baseline table.",
      contactInfo: "citizen@vejagam.org",
    });
    assert.equal(corr.ok, true);
    assert.equal(corr.record.status, "pending");

    const corrUpdated = requestService.updateCorrectionRequestStatus({
      requestId: corr.record.id,
      nextStatus: "verifying",
      userRole: "moderator",
      actor: "Demo (moderator)",
      reviewNote: "Cross-checking cadastral records",
    });
    assert.equal(corrUpdated.ok, true);
    assert.equal(corrUpdated.record?.status, "verifying");
  });
});
