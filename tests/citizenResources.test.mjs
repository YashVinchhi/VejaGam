import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

let vite;
let faqData;
let emergencyContacts;
let welfareSchemes;
let panchayatGlossary;
let portalGuide;
let documentChecklists;
let gramSabhaCalendar;

before(async () => {
  vite = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "silent",
  });
  faqData = await vite.ssrLoadModule("/src/data/faqData.ts");
  emergencyContacts = await vite.ssrLoadModule("/src/data/emergencyContacts.ts");
  welfareSchemes = await vite.ssrLoadModule("/src/data/welfareSchemes.ts");
  panchayatGlossary = await vite.ssrLoadModule("/src/data/panchayatGlossary.ts");
  portalGuide = await vite.ssrLoadModule("/src/data/portalGuide.ts");
  documentChecklists = await vite.ssrLoadModule("/src/data/documentChecklists.ts");
  gramSabhaCalendar = await vite.ssrLoadModule("/src/data/gramSabhaCalendar.ts");
});

after(async () => {
  await vite?.close();
});

function assertBilingual(field, context) {
  assert.ok(field && typeof field.gu === "string" && field.gu.trim().length > 0, `${context}: missing gu`);
  assert.ok(field && typeof field.en === "string" && field.en.trim().length > 0, `${context}: missing en`);
}

function assertUniqueIds(items, context) {
  const seen = new Set();
  for (const item of items) {
    assert.ok(item.id, `${context}: item missing id`);
    assert.equal(seen.has(item.id), false, `${context}: duplicate id ${item.id}`);
    seen.add(item.id);
  }
}

describe("citizen resource data modules", () => {
  it("provides bilingual FAQs with unique IDs and valid categories", () => {
    assert.ok(faqData.faqItems.length >= 10);
    assertUniqueIds(faqData.faqItems, "faqItems");
    const validCategories = new Set(faqData.faqCategories.map((c) => c.id));
    for (const item of faqData.faqItems) {
      assert.ok(validCategories.has(item.category), `invalid faq category ${item.category}`);
      assertBilingual(item.question, item.id);
      assertBilingual(item.answer, item.id);
    }
  });

  it("provides verified emergency contacts with valid dial links", () => {
    assert.ok(emergencyContacts.emergencyContacts.length >= 10);
    assertUniqueIds(emergencyContacts.emergencyContacts, "emergencyContacts");
    for (const contact of emergencyContacts.emergencyContacts) {
      assert.match(contact.dialHref, /^tel:\d+$/);
      assert.match(contact.number, /^\d+$/);
      assertBilingual(contact.name, contact.id);
      assertBilingual(contact.agency, contact.id);
      assertBilingual(contact.description, contact.id);
    }
  });

  it("provides government welfare schemes with official HTTPS URLs and documents", () => {
    assert.ok(welfareSchemes.welfareSchemes.length >= 8);
    assertUniqueIds(welfareSchemes.welfareSchemes, "welfareSchemes");
    for (const scheme of welfareSchemes.welfareSchemes) {
      assert.match(scheme.officialUrl, /^https:\/\/.+\.(gov|nic)\.in\//);
      assert.ok(scheme.documents.length >= 2, `${scheme.id}: expected >= 2 documents`);
      assertBilingual(scheme.title, scheme.id);
      assertBilingual(scheme.benefit, scheme.id);
      assertBilingual(scheme.eligibility, scheme.id);
    }
  });

  it("provides bilingual Panchayat glossary terms, portal guide steps, checklists, and Gram Sabha calendar", () => {
    assert.ok(panchayatGlossary.panchayatGlossary.length >= 12);
    assertUniqueIds(panchayatGlossary.panchayatGlossary, "panchayatGlossary");
    for (const term of panchayatGlossary.panchayatGlossary) {
      assertBilingual(term.term, term.id);
      assertBilingual(term.definition, term.id);
      assertBilingual(term.example, term.id);
    }

    assert.ok(portalGuide.portalWorkflowGuides.length >= 4);
    assertUniqueIds(portalGuide.portalWorkflowGuides, "portalWorkflowGuides");
    for (const guide of portalGuide.portalWorkflowGuides) {
      assertBilingual(guide.title, guide.id);
      assert.ok(guide.steps.length >= 3);
      for (const step of guide.steps) {
        assertBilingual(step.title, guide.id);
        assertBilingual(step.detail, guide.id);
      }
    }

    assert.ok(documentChecklists.serviceDocumentChecklists.length >= 5);
    assertUniqueIds(documentChecklists.serviceDocumentChecklists, "serviceDocumentChecklists");
    for (const checklist of documentChecklists.serviceDocumentChecklists) {
      assertBilingual(checklist.serviceName, checklist.id);
      assert.ok(checklist.items.length >= 3);
    }

    assert.ok(gramSabhaCalendar.gramSabhaCalendar.length >= 4);
    assertUniqueIds(gramSabhaCalendar.gramSabhaCalendar, "gramSabhaCalendar");
    for (const entry of gramSabhaCalendar.gramSabhaCalendar) {
      assertBilingual(entry.title, entry.id);
      assertBilingual(entry.agendaFocus, entry.id);
    }
  });
});
