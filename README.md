# વેજાગામ ગ્રામ પંચાયત ડિજિટલ પોર્ટલ
### Vejagam Village Citizen Governance & Transparency Platform

[![React](https://img.shields.io/badge/React-19.3-61dafb?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4.3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Standards](https://img.shields.io/badge/GIGW-3.0_Design_System-orange)](https://ux4g.gov.in/)
[![Language](https://img.shields.io/badge/Languages-ગુજરાતી_|_English-blue)](https://www.i18next.com/)

A modern, Gujarati-first, bilingual (Gujarati & English) citizen governance portal prototype built for **Vejagam Gram Panchayat** (Rajkot Taluka, Gujarat — adjacent to Atal Sarovar and the 2nd Ring Road). Operated as a community digital initiative in support of Vejagam Gram Panchayat, it demonstrates grievance reporting, case tracking, volunteer/CSR intake workflows, offline resilience, and public transparency dashboards using browser-local persistence (`localStorage`).

> **Important Disclosure**: This is a frontend prototype / demonstration build. Baseline demographic figures, cost breakdowns, and sample ledger entries are illustrative baseline datasets, and administrative controls run locally in `localStorage` without a backend server or production authentication. Built to follow WCAG 2.1 AA and GIGW 3.0 guidelines; formal accessibility audit is ongoing.

---

## 🏛️ Implemented Features

### 1. Citizen Grievance Reporting, Tracking & Endorsement
* **Centralized Grievance Service (`src/data/grievanceService.ts`)**: Single source of truth for unique case IDs, merged baseline and user-submitted complaints, stage updates, audit logs, and dynamic aggregate metrics (`getGrievanceStatistics`).
* **Complaint Tracking (`TrackComplaintBar`, `/problems`, `/problems/:id`)**: Search by Case ID, filter/sort by priority or category, switch cleanly between List and Leaflet Map views, export CSV datasets, and generate printable Gram SWAGAT draft sheets.
* **5-Step Report Wizard (`/report`)**: Per-step validation in Gujarati and English, GPS / manual location selection with error handling, optional unknown-impact toggle, DPDP 2023 consent requirement, client-side image validation/compression (up to 3 photos), voice recording placeholder toggle, and resilient draft auto-save with step recovery (`vejagam_report_draft`).
* **"Me Too" Endorsements**: Persisted per browser in `localStorage` with duplicate-endorsement prevention, storage-error handling, and cross-page live counter synchronization.

### 2. Community Engagement & Moderation Console
* **Volunteer, CSR Partnership & Correction Workflows (`volunteerService.ts`, `requestService.ts`)**: Validated submissions with duplicate detection, storage-quota safety, public contact privacy masking (`maskContactValue`), and live updates across `/help`, `/about#feedback`, and `/admin`.
* **Demo Admin Moderation Panel (`/admin`)**: Role-based permission checks (`Villager`, `Digital Sathi`, `Moderator`, `Panchayat Admin`, `Super Admin` — clearly labeled as a local demo), mandatory audit notes (`>= 8` characters), confirmation dialogs, duplicate-action prevention, and search/filter review panels for Volunteers, CSR Requests, and Correction Requests.

### 3. Bilingual Support, Accessibility & Offline Resilience
* **Persistent Gujarati / English Toggle (`src/i18n/index.ts`)**: Remembers selected language in `localStorage` (`vejagam_language`) and keeps `<html lang>` synchronized.
* **Offline Service Worker (`public/sw.js` & `public/offline.html`)**: Versioned shell/asset caches (`v2`), SPA offline route fallback to cached `index.html` (or `/offline.html`), reactive offline status indicators (`useOnlineStatus`), and explicit cache exclusion (`no-store`, `X-Network-Diagnostic: 1`, `?probe=`) for live speed probes.
* **Low-Data Speed Probe (`SpeedTestWidget.tsx`)**: Measures real download throughput and latency using lightweight (~12 KB) same-origin probes, handles offline/timeout errors gracefully, persists history, and displays unmeasured upload speed honestly as `Unavailable` / `ઉપલબ્ધ નથી`.
* **Accessibility Center (`UX4GAccessibilityWidget.tsx`)**: Font scaling, contrast themes, dyslexia font, link highlighting, grayscale, reduced motion, skip links, `:focus-visible` outlines, keyboard-accessible cards/modals, and single semantic `<main>` landmarking.

---

## 📂 Project Structure

```
vejagam/
├── public/
│   ├── favicon.svg              # Custom Vejagam Gram Panchayat SVG emblem
│   ├── manifest.json            # PWA manifest
│   ├── offline.html             # Bilingual offline fallback with emergency helplines
│   └── sw.js                    # Versioned service worker (v2) with diagnostic bypass
├── src/
│   ├── components/
│   │   ├── layout/              # Navbar (with offline banner), Layout (hash scroll), Footer
│   │   └── shared/              # TrackComplaintBar, SpeedTestWidget, Modals, Logo, Accessibility
│   ├── context/ToastContext.tsx # Global toast notification provider
│   ├── data/
│   │   ├── index.ts             # Static baseline seed data (unverified illustrative baseline)
│   │   ├── storageHelpers.ts    # Safe localStorage read/write, quota & corruption guards
│   │   ├── grievanceService.ts  # Centralized grievances, endorsements, roles, audit logs, stats
│   │   ├── volunteerService.ts  # Volunteer validation, persistence & admin status review
│   │   └── requestService.ts    # CSR & correction requests validation, persistence & review
│   ├── hooks/useOnlineStatus.ts # Reactive browser online/offline hook
│   ├── i18n/                    # i18next config + complete gu.ts and en.ts dictionaries
│   ├── pages/                   # 13 lazy-loaded routes (/ , /village, /problems, /report, /admin, ...)
│   └── types/index.ts           # Shared TypeScript interfaces
├── tests/
│   └── dataServices.test.mjs    # Automated node:test suite for core data services
├── AUDIT.md
├── CHANGELOG.md
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Setup, Test & Build Instructions

### Prerequisites
* [Node.js](https://nodejs.org/) v20+ (tested on Node v26)
* npm

### Installation & Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### Automated Tests (`node --test`)
```bash
npm test
```
Runs [tests/dataServices.test.mjs](tests/dataServices.test.mjs) covering `storageHelpers`, `grievanceService` (IDs, submissions, endorsements, role permissions, dynamic stats, corrupted storage safety), `volunteerService`, and `requestService`.

### Type Checking & Production Build
```bash
npx tsc -p tsconfig.json --noEmit
npm run build
npm run preview
```

---

## ⚠️ Known Limitations

1. **No Backend Server or Database**: All newly submitted grievances, status updates, audit logs, endorsements, speed test logs, volunteers, CSR requests, and correction requests persist only in browser `localStorage` on the user's device. Clearing browser storage resets added records back to the static baseline seed.
2. **Demo Authentication & SMS Disabled**: The Admin Panel role switcher (`/admin`) is a demonstration sandbox and does not provide real login security or server-side authorization. Phone numbers saved in forms are stored locally only; automated SMS notifications and OTP/voter verification are not active.
3. **Illustrative Baseline Figures**: Village census/survey baseline metrics (`~1,100` population, `~180` households), sample financial ledger entries, cost estimates, and before/after showcase stories in `src/data/index.ts` are static illustrative baseline records and are not externally live-audited.
4. **Live Speed Test Constraints**: `SpeedTestWidget` probes lightweight same-origin assets (`~12 KB`) to minimize mobile data usage and measure estimated latency and download throughput; live upload speed cannot be measured without a backend endpoint and is intentionally shown as unavailable (`null`).
5. **Local Storage Quota Limits**: Although uploaded photos are resized/compressed on the client, browser `localStorage` (~5 MB typical quota) limits total stored base64 images.

---

© 2026 Community initiative in support of Vejagam Gram Panchayat. All rights reserved.
