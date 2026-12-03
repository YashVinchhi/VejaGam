# Contributing to VejaGam

Thank you for your interest in contributing to **VejaGam** — the bilingual (Gujarati & English) citizen governance and transparency portal prototype for **Vejagam Gram Panchayat**.

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## Ways to Contribute

* **Bug Reports & Accessibility Fixes**: Report layout, contrast, keyboard navigation, screen-reader, or offline-caching issues.
* **Gujarati & English Localization**: Improve clarity and plain-language Gujarati phrasing in `src/i18n/gu.ts` and `src/i18n/en.ts`.
* **Citizen Resources & Data Accuracy**: Help verify village resources, welfare scheme links, or document checklists (see [CONTENT_NEEDED.md](CONTENT_NEEDED.md)).
* **Performance & Rural Connectivity**: Keep initial bundle sizes lean and ensure features work well in Low-Data Mode and weak 3G/4G environments.
* **Tests & Documentation**: Expand `node:test` coverage in `tests/` and keep documentation up to date.

---

## Development Setup

### Prerequisites
* [Node.js](https://nodejs.org/) v20+
* `npm`

### Steps
1. **Fork & Clone**
   ```bash
   git clone https://github.com/YashVinchhi/VejaGam.git
   cd VejaGam
   ```
2. **Install Dependencies**
   ```bash
   npm install
   ```
3. **Run Local Dev Server**
   ```bash
   npm run dev
   ```
4. **Create a Feature Branch**
   ```bash
   git checkout -b feat/your-feature-name
   ```

---

## Quality & Verification Checklist

Before opening a Pull Request, please verify all of the following:

1. **Automated Tests**
   ```bash
   npm test
   ```
2. **TypeScript Type Check**
   ```bash
   npx tsc -p tsconfig.json --noEmit
   ```
3. **Production Build**
   ```bash
   npm run build
   ```
4. **Bilingual Parity**: Ensure any new UI text is supported in both Gujarati (`gu`) and English (`en`).
5. **Accessibility & GIGW / UX4G Standards**:
   * Maintain WCAG 2.1 AA color contrast (at least `4.5:1` for normal text).
   * Keep interactive touch targets at least `44x44px` where practical.
   * Ensure keyboard focus visibility (`:focus-visible`) and proper ARIA labels.
6. **Honest Disclosures & No Dark Patterns**:
   * Do not present illustrative baseline data, demo moderation controls, or client-side persistence as verified official government records or live backend integrations.
   * Avoid autoplay media, deceptive countdowns, or unverified compliance claims.

---

## Commit Message Convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/):

* `feat: ...` — New user-facing feature or page section
* `fix: ...` — Bug fix or regression repair
* `perf: ...` — Bundle size, lazy loading, caching, or low-data optimization
* `style: ...` — CSS/Tailwind styling or formatting changes without logic changes
* `docs: ...` — Documentation updates (`README.md`, `CHANGELOG.md`, etc.)
* `test: ...` — Adding or updating tests in `tests/`
* `refactor: ...` — Internal code improvements without behavior change

---

## Pull Request Process

1. Ensure your branch is rebased or merged cleanly with `main`.
2. Provide a clear summary of what changed, why it matters for rural citizens or maintainers, and screenshots for UI changes.
3. Confirm `npm test` and `npm run build` pass locally.
4. Request a review from a project maintainer.
