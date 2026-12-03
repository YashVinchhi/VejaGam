# વેજાગામ ગ્રામ પંચાયત ડિજિટલ પોર્ટલ
### VejaGam — Vejagam Gram Panchayat Citizen Governance & Transparency Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![GitHub last commit](https://img.shields.io/github/last-commit/YashVinchhi/VejaGam?color=blue)](https://github.com/YashVinchhi/VejaGam/commits/main)
[![GitHub commit activity](https://img.shields.io/github/commit-activity/m/YashVinchhi/VejaGam?color=teal)](https://github.com/YashVinchhi/VejaGam/pulse)
[![GitHub contributors](https://img.shields.io/github/contributors/YashVinchhi/VejaGam?color=orange)](https://github.com/YashVinchhi/VejaGam/graphs/contributors)
[![GitHub issues](https://img.shields.io/github/issues/YashVinchhi/VejaGam)](https://github.com/YashVinchhi/VejaGam/issues)
[![GitHub pull requests](https://img.shields.io/github/issues-pr/YashVinchhi/VejaGam)](https://github.com/YashVinchhi/VejaGam/pulls)
[![Repo size](https://img.shields.io/github/repo-size/YashVinchhi/VejaGam)](https://github.com/YashVinchhi/VejaGam)

[![React](https://img.shields.io/badge/React-19.3-61dafb?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4.3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GIGW 3.0](https://img.shields.io/badge/Standards-GIGW_3.0_%2F_UX4G-orange)](https://ux4g.gov.in/)
[![Languages](https://img.shields.io/badge/Languages-%E0%AA%97%E0%AB%81%E0%AA%9C%E0%AA%B0%E0%AA%BE%E0%AA%A4%E0%AB%80_%7C_English-blue)](https://www.i18next.com/)

A modern, Gujarati-first, bilingual (**ગુજરાતી & English**) citizen governance portal prototype built for **Vejagam Gram Panchayat** (Rajkot Taluka, Gujarat — adjacent to Atal Sarovar and the 2nd Ring Road). Operated as a community digital initiative in support of Vejagam Gram Panchayat, it demonstrates citizen grievance reporting, case tracking, a bilingual citizen help hub, volunteer and CSR intake workflows, low-data rural optimization, offline resilience, and public transparency dashboards using browser-local persistence (`localStorage`).

> **Important Disclosure**: This is a frontend prototype / demonstration build. Baseline demographic figures, cost breakdowns, and sample ledger entries are illustrative baseline datasets, and administrative controls run locally in `localStorage` without a backend server or production authentication. Built to follow WCAG 2.1 AA and GIGW 3.0 guidelines; formal accessibility audit is ongoing.

---

## 📑 Table of Contents

- [Implemented Features](#-implemented-features)
- [Portal Routes](#-portal-routes)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Repository Activity & Project Docs](#-repository-activity--project-docs)
- [Contributing & Community Standards](#-contributing--community-standards)
- [Known Limitations](#-known-limitations)
- [License](#-license)

---

## 🏛️ Implemented Features

### 1. Citizen Grievance Reporting, Tracking & Endorsement
* **Centralized Grievance Service (`src/data/grievanceService.ts`)**: Single source of truth for unique Case IDs, merged baseline and user-submitted complaints, stage updates, audit logs, and dynamic aggregate metrics (`getGrievanceStatistics`).
* **Complaint Tracking (`TrackComplaintBar`, `/problems`, `/problems/:id`)**: Search by Case ID, filter/sort by priority or category, switch between List and lazy-loaded Leaflet Map views, export CSV datasets, and generate printable Gram SWAGAT draft sheets.
* **5-Step Report Wizard (`/report`)**: Per-step validation in Gujarati and English, GPS/manual location selection with error handling, optional unknown-impact toggle, DPDP 2023 consent requirement, client-side image validation/compression (up to 3 photos), voice recording placeholder toggle, and resilient draft auto-save with step recovery (`vejagam_report_draft`).
* **"Me Too" Endorsements**: Persisted per browser in `localStorage` (`vejagam_endorsed_grievances`) with duplicate-endorsement prevention, storage-error handling, and cross-page live counter synchronization.

### 2. Citizen Information & Help Hub (`/resources`)
Dedicated bilingual citizen reference center (`src/pages/CitizenResourcesPage.tsx` and `src/components/citizen/`) featuring quick-jump navigation across:
* **Bilingual FAQ (`FaqSection.tsx`)**
* **Verified Emergency Contact Directory (`EmergencyDirectorySection.tsx`)**
* **Government Welfare Schemes (`WelfareSchemesSection.tsx`)**
* **Panchayat Terminology Glossary (`PanchayatGlossarySection.tsx`)**
* **Portal Usage Guide (`PortalUsageGuideSection.tsx`)**
* **Certificate & Document Checklists (`DocumentChecklistSection.tsx`)**
* **Gram Sabha Calendar (`GramSabhaCalendarSection.tsx`)**

### 3. Community Engagement & Moderation Console
* **Volunteer, CSR Partnership & Correction Workflows (`volunteerService.ts`, `requestService.ts`)**: Validated submissions with duplicate detection, storage-quota safety, public contact privacy masking (`maskContactValue`), and live updates across `/help`, `/about#feedback`, and `/admin`.
* **Demo Admin Moderation Panel (`/admin`)**: Role-based permission checks (`Villager`, `Digital Sathi`, `Moderator`, `Panchayat Admin`, `Super Admin` — clearly labeled as a local demo), breadcrumb navigation, mandatory audit notes (`>= 8` characters), confirmation dialogs, duplicate-action prevention, and search/filter review panels for Volunteers, CSR Requests, and Correction Requests.

### 4. Bilingual Support, Accessibility, Low-Data Mode & Offline Resilience
* **Persistent Gujarati / English Toggle (`src/i18n/index.ts`)**: Remembers selected language in `localStorage` (`vejagam_language`) and keeps `<html lang>` synchronized.
* **Low-Data Mode (`src/context/LowDataContext.tsx`)**: Respects browser `navigator.connection.saveData` preferences and provides a persistent toggle (`vejagam_low_data_mode`) alongside lazy image loading and async decoding for rural 3G/4G connections.
* **Offline Service Worker (`public/sw.js` & `public/offline.html`)**: Versioned shell/asset caches (`v2`), SPA offline route fallback to cached `index.html` (or `/offline.html`), reactive offline status indicators (`useOnlineStatus`), and explicit cache exclusion (`no-store`, `X-Network-Diagnostic: 1`, `?probe=`) for live speed probes.
* **Low-Data Speed Probe (`SpeedTestWidget.tsx`)**: Measures real download throughput and latency using lightweight (~12 KB) same-origin probes, handles offline/timeout errors gracefully, persists history, and displays unmeasured upload speed honestly as `Unavailable` / `ઉપલબ્ધ નથી`.
* **Accessibility Center (`UX4GAccessibilityWidget.tsx`)**: Font scaling, contrast themes, dyslexia font, link highlighting, grayscale, reduced motion, skip links, `:focus-visible` outlines, keyboard-accessible cards/modals, accessible page loading skeletons (`Skeleton.tsx`), back-to-top navigation (`BackToTop.tsx`), and single semantic `<main>` landmarking.

---

## 🗺️ Portal Routes

| Route | Page | Purpose |
|---|---|---|
| `/` | `HomePage` | Official-style hero, Citizen Service Desk, live stats strip, quick tracking |
| `/village` | `VillagePage` | Village overview, baseline demographics, amenities & Leaflet map |
| `/problems` | `ProblemsPage` | Filterable grievance catalog, Map/List toggle, CSV export |
| `/problems/:id` | `ProblemDetailPage` | Case timeline, photo evidence, "Me Too" endorsement, SWAGAT sheet |
| `/report` | `ReportPage` | 5-step bilingual grievance submission wizard with draft recovery |
| `/resources` | `CitizenResourcesPage` | Bilingual FAQ, emergency numbers, welfare schemes, glossary, checklists, Gram Sabha |
| `/resources/faq` | `FaqPage` | Dedicated bilingual frequently asked questions |
| `/resources/emergency` | `EmergencyDirectoryPage` | Dedicated verified emergency helplines & contacts |
| `/resources/schemes` | `WelfareSchemesPage` | Dedicated government welfare schemes directory |
| `/resources/glossary` | `PanchayatGlossaryPage` | Dedicated Panchayat terminology glossary |
| `/resources/portal-guide` | `PortalUsageGuidePage` | Dedicated step-by-step portal usage guide |
| `/resources/documents` | `DocumentChecklistPage` | Dedicated certificate & document checklists |
| `/resources/gram-sabha` | `GramSabhaCalendarPage` | Dedicated Gram Sabha schedule & agenda calendar |
| `/help` | `HelpPage` | Volunteer signup & CSR partnership intake |
| `/stories` | `StoriesPage` | Village elder spotlights & cultural calendar |
| `/impact` | `ImpactPage` | Public resolution ledger, departmental timelines & CSV export |
| `/updates` | `UpdatesPage` | Monthly digests & chronological community dispatches |
| `/about` | `AboutPage` | Governance structure, RTI/Charter/DPDP policies, screen reader guide, correction form |
| `/sitemap` | `SitemapPage` | Full hierarchical portal navigation |
| `/admin` | `AdminPage` | Local demo moderation console (grievances, volunteers, CSR, corrections) |

---

## 📂 Project Structure

```text
vejagam/
├── .gitea/
│   └── workflows/
│       └── deploy.yaml            # CI/CD build & SSH deploy workflow
├── public/
│   ├── favicon.svg                # Custom Vejagam Gram Panchayat SVG emblem
│   ├── manifest.json              # PWA manifest
│   ├── offline.html               # Bilingual offline fallback with emergency helplines
│   └── sw.js                      # Versioned service worker (v2) with diagnostic bypass
├── src/
│   ├── components/
│   │   ├── citizen/               # FAQ, Emergency Directory, Welfare Schemes, Glossary, Checklists, Calendar
│   │   ├── layout/                # Navbar (with offline banner), Layout (hash scroll), Footer
│   │   └── shared/                # TrackComplaintBar, SpeedTestWidget, Modals, Accessibility, Skeletons
│   ├── context/
│   │   ├── LowDataContext.tsx     # Rural Low-Data Mode context & Save-Data detection
│   │   └── ToastContext.tsx       # Global toast notification provider
│   ├── data/
│   │   ├── index.ts               # Static baseline seed data (illustrative baseline)
│   │   ├── storageHelpers.ts      # Safe localStorage read/write, quota & corruption guards
│   │   ├── grievanceService.ts    # Centralized grievances, endorsements, roles, audit logs, stats
│   │   ├── volunteerService.ts    # Volunteer validation, persistence & admin status review
│   │   ├── requestService.ts      # CSR & correction requests validation, persistence & review
│   │   └── *.ts                   # Citizen resource datasets (FAQs, schemes, glossary, calendar, etc.)
│   ├── hooks/
│   │   └── useOnlineStatus.ts     # Reactive browser online/offline hook
│   ├── i18n/                      # i18next config + complete gu.ts and en.ts dictionaries
│   ├── pages/                     # 20 lazy-loaded route pages + NotFoundPage
│   └── types/index.ts             # Shared TypeScript interfaces
├── tests/
│   ├── citizenResources.test.mjs  # Tests for bilingual citizen resource datasets
│   └── dataServices.test.mjs      # Tests for storageHelpers, grievance, volunteer & request services
├── AUDIT.md                       # Phase 0 UI/UX, accessibility & compliance audit
├── CHANGELOG.md                   # Detailed release and milestone history
├── CODE_OF_CONDUCT.md             # Contributor Covenant v2.1
├── CONTENT_NEEDED.md              # Checklist of village content pending verification
├── CONTRIBUTING.md                # Contributor setup, testing & coding guidelines
├── LICENSE                        # MIT License
├── SECURITY.md                    # Security policy & prototype scope disclosure
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **UI Framework** | React `19.3` + React Router `7.18` |
| **Language** | TypeScript `~7.0` |
| **Build Tool** | Vite `8.3` |
| **Styling** | Tailwind CSS `4.3` (`@tailwindcss/vite`) |
| **Internationalization** | `i18next` `27.1` + `react-i18next` `18.0` |
| **Mapping** | Leaflet `1.9` + `react-leaflet` `5.0` (lazy-loaded) |
| **Icons** | `lucide-react` `1.73` |
| **Testing** | Node.js built-in test runner (`node --test`) |

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) v20+
* `npm`

### Installation & Local Development
```bash
git clone https://github.com/YashVinchhi/VejaGam.git
cd VejaGam
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### Automated Tests (`node --test`)
```bash
npm test
```
Runs [tests/dataServices.test.mjs](tests/dataServices.test.mjs) and [tests/citizenResources.test.mjs](tests/citizenResources.test.mjs) covering `storageHelpers`, `grievanceService`, `volunteerService`, `requestService`, and citizen resource datasets (10 tests across 4 suites).

### Type Checking & Production Build
```bash
npx tsc -p tsconfig.json --noEmit
npm run build
npm run preview
```

---

## 📊 Repository Activity & Project Docs

Track ongoing development, milestones, and community contributions:

* **Recent Activity**: [Commit History](https://github.com/YashVinchhi/VejaGam/commits/main) · [Repository Pulse](https://github.com/YashVinchhi/VejaGam/pulse) · [Contributors](https://github.com/YashVinchhi/VejaGam/graphs/contributors)
* **Changelog**: See [CHANGELOG.md](CHANGELOG.md) for phase-by-phase engineering and UI/UX milestones.
* **Accessibility & Compliance Audit**: See [AUDIT.md](AUDIT.md) for the baseline WCAG 2.1 AA / GIGW 3.0 evaluation.
* **Pending Field Content**: See [CONTENT_NEEDED.md](CONTENT_NEEDED.md) for local village content items awaiting verification.

<a href="https://github.com/YashVinchhi/VejaGam/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=YashVinchhi/VejaGam" alt="VejaGam Contributors" />
</a>

---

## 🤝 Contributing & Community Standards

Contributions from civic technologists, Gujarati translators, accessibility reviewers, and community volunteers are warmly welcome!

* **How to Contribute**: Read [CONTRIBUTING.md](CONTRIBUTING.md) for branch workflow, bilingual parity, UX4G/WCAG 2.1 AA expectations, and Conventional Commit guidelines.
* **Code of Conduct**: All contributors and maintainers follow the [Contributor Covenant Code of Conduct (v2.1)](CODE_OF_CONDUCT.md) to keep collaboration respectful and inclusive.
* **Security Policy**: See [SECURITY.md](SECURITY.md) for scope disclosures and responsible vulnerability reporting.

---

## ⚠️ Known Limitations

1. **No Backend Server or Database**: All newly submitted grievances, status updates, audit logs, endorsements, speed test logs, volunteers, CSR requests, and correction requests persist only in browser `localStorage` on the user's device. Clearing browser storage resets added records back to the static baseline seed.
2. **Demo Authentication & SMS Disabled**: The Admin Panel role switcher (`/admin`) is a demonstration sandbox and does not provide real login security or server-side authorization. Phone numbers saved in forms are stored locally only; automated SMS notifications and OTP/voter verification are not active.
3. **Illustrative Baseline Figures**: Village census/survey baseline metrics (`~1,100` population, `~180` households), sample financial ledger entries, cost estimates, and before/after showcase stories in `src/data/index.ts` are static illustrative baseline records and are not externally live-audited.
4. **Live Speed Test Constraints**: `SpeedTestWidget` probes lightweight same-origin assets (`~12 KB`) to minimize mobile data usage and measure estimated latency and download throughput; live upload speed cannot be measured without a backend endpoint and is intentionally shown as unavailable (`null`).
5. **Local Storage Quota Limits**: Although uploaded photos are resized/compressed on the client, browser `localStorage` (~5 MB typical quota) limits total stored base64 images.

---

## 📄 License

This project's source code is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for full details.

**Content & Civic Attribution Notice**: Portal initiative content is operated as a community digital initiative in support of **Vejagam Gram Panchayat**. For statutory or legal interpretations, official Government Gazettes and physical Gram Panchayat resolution registers prevail.
