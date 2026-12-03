# વેજાગામ ગ્રામ પંચાયત ડિજિટલ પોર્ટલ
### Vejagam Village Citizen Governance & Transparency Platform

[![React](https://img.shields.io/badge/React-19.3-61dafb?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4.3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Accessibility](https://img.shields.io/badge/Accessibility-WCAG_2.1_AA_Targeted_(Audit_in_Progress)-blue)](https://www.w3.org/WAI/standards-guidelines/wcag/)
[![Standards](https://img.shields.io/badge/GIGW-3.0_Design_System-orange)](https://ux4g.gov.in/)
[![Language](https://img.shields.io/badge/Languages-ગુજરાતી_|_English-blue)](https://www.i18next.com/)

A modern, Gujarati-first, mobile-first, and evidence-driven digital civic platform built for **Vejagam Gram Panchayat** (Rajkot Taluka, Gujarat — adjacent to Atal Sarovar and the 2nd Ring Road). Operated as a community digital initiative in support of Vejagam Gram Panchayat, the platform connects rural residents, village leadership, administrative authorities, NGOs, CSR teams, and volunteers through verifiable on-ground proof, real-time public tracking, and civic engagement.

> **Note on Compliance**: Built to follow WCAG 2.1 AA and GIGW 3.0 guidelines; audit in progress. This portal is a community-supported initiative and does not assert official government authorship or utilize the State Emblem without statutory authorization.

---

## 🏛️ Vision & Core Architecture

Traditional rural grievance tracking often lacks transparency and evidence. The Vejagam Village Platform bridges this gap through three foundational layers:

1. **Verifiable Proof**: Every community problem is geotagged with GPS coordinates, photographic evidence, timestamps, and an official audit trail linked to the responsible authority (GWSSB, R&B, GSRTC, Revenue/Talati, Gram Panchayat).
2. **Actionable Civic Sponsorship**: Priority capital projects are packaged with transparent costings, beneficiary counts, timelines, and ready-to-file administrative documents (e.g., Gujarat Gram SWAGAT).
3. **Heritage & Identity**: Highlights the village's oral history, cultural festivals, elder testimonies, and community strengths to foster civic pride and long-term volunteerism.

---

## 🌟 Key Features

### 🇮🇳 National Web Standards & Accessibility Architecture
* **UX4G Token Foundations**: Standardized color harmonies (Ashoka Obsidian `#070F1E`, Saffron `#EA580C`, Emerald `#047857`), custom elevation tokens, and 2px visible focus rings with 2px offsets (WCAG 2.1 AA compliant).
* **Tricolor Ribbon**: Header featuring the national tricolor gradient with luminous drop glow.
* **Floating Accessibility Center**:
  * Real-time dynamic font scaling (`90%`, `100%`, `115%`, `125%`).
  * Contrast modes: Standard, *Midnight Gold High Contrast* (`#000000` / `#FFFF00`), and *Inverted Light High Contrast*.
  * Reading aids: Dyslexia-friendly clean font, interactive link highlighting, grayscale filter, and pause motion toggle.
  * Preferences persist across sessions in `localStorage`.
* **Keyboard Navigation & Skip Link**: Accessible `#main-content` skip anchor for screen reader users.

### ⚡ Interactive Microinteractions
* **Cellular Bandwidth Diagnostic Lab**: Live SVG speedometer gauge with physics-based needle movement, real-time latency ping jitter, crowdsourced carrier testing (Jio, Airtel, Vi, BSNL), and DoT/TRAI advocacy logs.
* **Animated Demographic Counters**: Number count-up animation (`StatCard`) featuring cubic easing for population, households, land area, and resolution counts.
* **Civic Endorsement ("Me Too")**: Real-time heart-bounce pulse animation (`animate-heart-pulse`) with SMS verification gate and live counter increments.
* **Grievance Resolution Lifecycle**: Interactive 6-stage tracker (*Reported → Verified → Endorsed → Filed → Funded → Resolved*) with pulsing status indicators and SLA stage tooltips.
* **Voice Recording & Audio Equalizer**: Animated sound wave visualizer when recording oral grievance reports or listening to village elder oral histories.
* **Global Toast System**: Floating spring-animated notifications for form submissions, link copying, and accessibility updates.

### 📱 Full Citizen Workflow & Tools
* **5-Step Grievance Wizard**: Category picker, camera/upload photo preview, automated GPS coordinate locking, voice recording, and anonymous/individual options.
* **Interactive Leaflet Maps**: Geotagged map pins of village problems with custom popups and coordinate readouts.
* **Open Data CSV Export**: On-demand download of public case records and resolution metrics.
* **Gram SWAGAT Ready-to-File Sheets**: Automated generation of official government representation sheets with print-friendly formatting.
* **Public Transparency Ledger**: Itemized ledger of in-kind and financial support with source verification.

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 8](https://vitejs.dev/) with rolldown code-splitting |
| **Styling & Design Tokens** | [Tailwind CSS v4](https://tailwindcss.com/) with UX4G Design System tokens |
| **Internationalization** | [i18next](https://www.i18next.com/) & [react-i18next](https://react.i18next.com/) (Gujarati & English) |
| **Routing** | [React Router v7](https://reactrouter.com/) |
| **Geospatial & Mapping** | [Leaflet](https://leafletjs.com/) & [React-Leaflet v5](https://react-leaflet.js.org/) |
| **Iconography** | [Lucide React](https://lucide.dev/) |

---

## 📂 Project Structure

```
vejagam/
├── public/                 # Static assets, manifests, icons
├── src/
│   ├── assets/             # Branding and SVG graphics
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx             # Top Gov utility bar, tricolor ribbon, navigation
│   │   │   ├── Footer.tsx             # 24x7 Helplines, legal policies, GIGW strip
│   │   │   └── Layout.tsx             # Root template with ToastProvider & Accessibility dock
│   │   └── shared/
│   │       ├── ProjectCard.tsx        # Bento-style project cards with pledge microinteraction
│   │       ├── ProjectPackModal.tsx   # Detailed blueprint and budget breakdown modal
│   │       ├── SpeedTestWidget.tsx    # Live speedometer gauge & carrier test lab
│   │       ├── StatCard.tsx           # Animated count-up demographic cards
│   │       ├── StatusBadge.tsx        # Semantic status chips with pulsing indicators
│   │       ├── SwagatModal.tsx        # Gujarat Gram SWAGAT application generator
│   │       ├── UX4GAccessibilityWidget.tsx # Floating accessibility dock & display settings
│   │       └── VolunteerModal.tsx     # Skill-based volunteer registration dialog
│   ├── context/
│   │   └── ToastContext.tsx           # Global notification toast provider
│   ├── data/
│   │   └── index.ts                   # Baseline survey data, verified problems, projects, updates
│   ├── i18n/
│   │   ├── en.ts                      # English translations
│   │   ├── gu.ts                      # Complete Gujarati translations
│   │   └── index.ts                   # i18next configuration
│   ├── pages/
│   │   ├── HomePage.tsx               # Bento grid, hero ticker, speed test, priority needs
│   │   ├── VillagePage.tsx            # Demographic profiles, livelihoods, geography
│   │   ├── ProblemsPage.tsx           # Searchable problem directory with Map/List view & CSV export
│   │   ├── ProblemDetailPage.tsx      # Case files, 6-stage lifecycle, photo evidence, SWAGAT
│   │   ├── HelpPage.tsx               # 4 ways to help, volunteer hub, CSR partnership form
│   │   ├── StoriesPage.tsx            # Oral histories with audio visualizer, cultural calendar
│   │   ├── ImpactPage.tsx             # Transparency ledger, resolution days, before/after showcase
│   │   ├── UpdatesPage.tsx            # Chronological village dispatches and monthly digest
│   │   ├── ReportPage.tsx             # 5-step citizen problem reporting wizard
│   │   ├── AboutPage.tsx              # Governance, correction requests, mandatory GIGW policies
│   │   └── AdminPage.tsx              # Role switcher & audit trail moderation console
│   ├── types/
│   │   └── index.ts                   # TypeScript data contracts and types
│   ├── index.css                      # Tailwind v4 theme, UX4G tokens, animations
│   └── main.tsx                       # App entry point
├── index.html                         # HTML template with Noto Sans Gujarati & Inter webfonts
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (version 18.0 or higher recommended)
* [npm](https://www.npmjs.com/) (version 9.0 or higher)

### Installation
Clone the repository and install dependencies:
```bash
git clone https://<your-gitea-host>/<org>/vejagam.git
cd vejagam
npm install
```

### Running Locally
Start the development server:
```bash
npm run dev
```
Open your browser at `http://localhost:5173` to explore the portal.

### Type Checking
Verify all TypeScript definitions:
```bash
npx tsc -p tsconfig.json --noEmit
```

### Building for Production
Create an optimized production bundle:
```bash
npm run build
```
Assets will be compiled into the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

---

## 🚢 Deployment (Gitea Actions)

Automated deployment is configured in [`.gitea/workflows/deploy.yaml`](.gitea/workflows/deploy.yaml) and runs on pushes to `main` / `master` or manual `workflow_dispatch` triggers. It installs dependencies with `npm ci`, runs `npm run build`, syncs files to the target host over SSH using `rsync`, and serves the built application on port `5173`.

### Required Gitea Repository Secrets
Configure these secrets under **Repository Settings → Actions → Secrets** (no credentials or host addresses are stored in the repository):

| Secret | Required | Description |
|---|---|---|
| `SSH_HOST` | Yes | Target deployment server hostname or IP address. |
| `SSH_USER` | Yes | SSH user on the deployment host (must have access to the deploy directory and Node.js). |
| `SSH_PRIVATE_KEY` | Yes | Private key for a dedicated SSH deploy key (`ssh-keygen -t ed25519`), with its public key added to `~/.ssh/authorized_keys` on the host. |
| `SSH_KNOWN_HOSTS` | Yes | Pinned host public key entry used for `StrictHostKeyChecking=yes` verification. |
| `SSH_PORT` | No | SSH port on the target host (defaults to `22`). |
| `DEPLOY_PATH` | No | Target directory on the host (defaults to `/home/<SSH_USER>/vejagam`). |

### Capturing `SSH_KNOWN_HOSTS` Securely
Run `ssh-keyscan` from a trusted network and verify the host key fingerprint against the server before saving the output to `SSH_KNOWN_HOSTS`:
```bash
ssh-keyscan -p <port> -H <ssh-host>
```

---

## 📞 Citizen Emergency & Grievance Directory

| Service | Helpline | Department |
|---|---|---|
| **Gujarat CM Grievance** | **1076** | Chief Minister's Office, Gujarat |
| **Abhayam Women Helpline** | **181** | Women & Child Development Department |
| **Kisan Call Center** | **1551** | Ministry of Agriculture & Farmers Welfare |
| **Anti-Corruption Bureau** | **1064** | ACB Gujarat State |
| **Vejagam Gram Panchayat** | Office Hours: Mon - Sat 10:00 AM - 5:00 PM | Babra / Rajkot Taluka, Gujarat |

---

## 📜 Compliance & Attribution

* **Design Standard**: Built using the **UX4G (User Experience for Government)** component architecture and design tokens.
* **Accessibility**: Built to follow **WCAG 2.1 Level AA** and India's **Rights of Persons with Disabilities (RPwD) Act 2016**; full audit in progress.
* **Government Guidelines**: Adheres to **GIGW 3.0** (Guidelines for Indian Government Websites) specifications for security, hyperlinking, copyright, and privacy policies.
* **Data Protection**: Structured in accordance with India's **Digital Personal Data Protection (DPDP) Act 2023**; citizen phone numbers, geolocation, and identifiers require clear consent and remain confidential.

---

© 2026 Community initiative in support of Vejagam Gram Panchayat. All rights reserved.
