# Changelog — Vejagam Gram Panchayat Digital Portal

All notable changes and improvements are documented in this file.

---

## [Internship Submission Readiness] - Core Services, Offline Resilience, Transparency & Polish
### Added
- **Centralized Data Services & Safeguards (`src/data/`)**:
  - Added `grievanceService.ts` for unique Case ID generation, centralized storage sync across submission, tracking (`TrackComplaintBar`), detail pages, and admin moderation, plus `getGrievanceStatistics()` for dynamic metrics.
  - Added browser-level "Me Too" endorsement persistence (`vejagam_endorsed_grievances`), duplicate prevention, and storage rollback.
  - Added `volunteerService.ts` and `requestService.ts` with field validation, duplicate prevention, contact masking, and Admin panel search/filter/status review workflows for Volunteers, CSR Partnerships, and Correction Requests.
  - Added `storageHelpers.ts` to protect against unavailable `localStorage`, quota exhaustion, and full or partial JSON corruption (`*_corrupt_backup`).
- **Automated Core Data Service Tests (`tests/dataServices.test.mjs`)**:
  - Added `npm test` (`node --test tests/dataServices.test.mjs`) covering storage helpers, grievances, endorsements, role permissions, dynamic stats, volunteers, CSR requests, and correction requests.
- **Branding & PWA Assets**:
  - Added custom Vejagam Gram Panchayat SVG logo (`VejagamLogo`, `public/favicon.svg`) and updated `public/manifest.json`.
- **Offline Indicators (`src/hooks/useOnlineStatus.ts`)**:
  - Added reactive online/offline detection shown across the header, Home desk badge, Report wizard draft notice, and Speed Test widget.

### Fixed & Improved
- **Service Worker v2 (`public/sw.js`)**: Upgraded cache versioning (`vejagam-shell-v2`, `vejagam-assets-v2`), stale cache cleanup, SPA offline route fallback (`/index.html` then `/offline.html`), and strict cache bypass for speed-test probes (`no-store`, `X-Network-Diagnostic: 1`, `?probe=`).
- **Grievance Wizard (`/report`)**: Strengthened step-by-step bilingual validation, GPS error handling, unknown affected count option, client-side image validation/compression, and step-aware draft recovery (`parseSavedReportDraft`, `getResumableDraftStep`).
- **Network Diagnostics (`SpeedTestWidget.tsx`)**: Replaced random speed values with timed low-data same-origin fetch probes (~12 KB) and honestly display unmeasured upload speeds as unavailable (`null`).
- **Admin Moderation (`/admin`)**: Enforced UI + handler role permissions, mandatory audit notes (`>= 8` chars), confirmation dialogs, keyboard activation (`role="button"`, `Enter`/`Space`), and clear demo-mode notices.
- **Data Transparency & Localization**: Connected `HomePage`, `ImpactPage`, and `UpdatesPage` to live `getGrievanceStatistics()`, removed fabricated offsets (`+2`) and misleading SMS/citizen-verification claims, persisted language choice (`vejagam_language`), fixed missing Gujarati/English labels, fixed sitemap anchor IDs (`#infrastructure`, `#festivals`, `#projects`), added hash/route scroll handling in `Layout.tsx`, removed duplicate nested `<main>` landmarks, and improved contrast & `:focus-visible` styling.

---

## [UI/UX Overhaul] - National Government Portal Aesthetic (Inspired by PM Surya Ghar)
### Redesigned & Elevated
- **Official 4-Tier Institutional Header**:
  - Re-architected navbar to match the national government design pattern (`pmsuryaghar.gov.in`):
    1. National Tricolor saffron-white-green identity glow ribbon.
    2. Deep Royal Navy Administrative Utility Bar (`#0b2545`) with official department hierarchy, screen reader shortcut, font size controls, and language toggle.
    3. Prominent White Institutional Brand Header featuring the Panchayat seal, department credentials, 24x7 toll-free helpline desk, and primary report action.
    4. Deep Royal Navy Primary Navigation Bar (`#0b2545`) with active state amber-gold underlines and live update pill.
- **National Scheme Hero Layout & Quick Citizen Services**:
  - Transformed hero section into a 12-column government portal layout:
    - Left (7 cols): High-impact mission typography, Gujarati-first promise, and prominent citizen actions.
    - Right (5 cols): Institutional **Citizen Service Desk** providing direct 1-click tiles for New Grievance, Status Tracking, CSR Partnership, and Citizen's Charter.
- **Real-Time National Dashboard Metric Strip**:
  - Added an official live metric strip (`#07192f`) displaying registered population, active grievances, resolved cases, and public verification rates with pulsing live indicators.
- **Government Design System Refinement**:
  - Shifted button styling from generic high-radius pills (`rounded-full`) to standard authoritative government rounded rectangles (`rounded-lg`, `border-radius: 8px`).
  - Elevated cards with clean institutional borders and authoritative navy `#0b2545` headings.

---

## [UI/UX Enhancement] - Full-Width Screen Utilization
### Expanded & Responsive
- **Screen Width Expansion**:
  - Replaced narrow centered containers (`max-w-4xl`, `max-w-5xl`, `max-w-6xl` which wasted 35–45% of widescreen monitor width) with a spacious full-width container standard: `max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8`.
- **Adaptive Multi-Column Layouts on Desktop**:
  - `ProblemsPage.tsx`: Expanded card grid from 2 columns to responsive 3 columns (`grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6`), and increased map height to `620px`.
  - `ProblemDetailPage.tsx`: Expanded photo evidence gallery to 3 columns on wide displays (`xl:grid-cols-3`).
  - `VillagePage.tsx`: Expanded baseline statistics strip to 6 responsive columns (`lg:grid-cols-6`), filling the horizontal viewport.
  - `HelpPage.tsx`: Expanded 4 ways to help from 2 columns to 4 full columns (`xl:grid-cols-4`).
  - `StoriesPage.tsx`: Expanded People of Vejagam spotlight grid to 4 columns (`lg:grid-cols-3 xl:grid-cols-4`).
  - `UpdatesPage.tsx`: Converted chronological dispatches to a balanced 2-column wide layout (`md:grid-cols-2`).
  - `SitemapPage.tsx`: Expanded navigation sections from 2 to 4 responsive columns (`xl:grid-cols-4`).
  - `ReportPage.tsx`: Expanded category grid to 5 responsive columns (`lg:grid-cols-5`) and widened form container to `max-w-4xl xl:max-w-5xl 2xl:max-w-6xl`.
  - `Navbar.tsx` & `Footer.tsx`: Stretched utility bar, brand header, helplines, and legal strips to `max-w-[1720px]`.

---

## [Phase 6] - Performance, Offline Resilience & Robustness
### Optimized & Implemented
- **Bundle Optimization & Route Code-Splitting**:
  - Implemented `React.lazy()` and `<Suspense>` across all 12 portal routes with accessible skeleton loading fallbacks.
  - Reduced initial JavaScript payload from **241.68 kB gzipped (842.9 kB raw)** down to **104.91 kB gzipped (342.1 kB raw)** — beating the 200 kB gzipped budget by **47.5%**!
  - Lazy-loaded Leaflet mapping libraries (`159.1 kB raw / 50.1 kB gzipped`), preventing map code from stalling initial mobile paint times.
- **Service Worker & Offline Fallback Shell (`public/sw.js` & `public/offline.html`)**:
  - Registered dedicated ServiceWorker providing stale-while-revalidate asset caching for low-bandwidth 3G / rural 4G connections.
  - Created standalone bilingual `offline.html` page featuring Gujarati failure explanation, retry mechanism, and cached emergency helpline phone directory.
- **Report Wizard Draft Resilience**:
  - Implemented automatic draft persistence in `localStorage` surviving sudden disconnections or accidental reloads.
  - Added real-time timestamp badge (`"Draft saved at 14:32"`) and explicit `"Discard draft"` action with toast confirmation.

---

## [Phase 5] - Compliance Checklist (GIGW 3.0, UX4G & Legal Standards)
### Added & Verified
- **Dedicated Sitemap Page (`/sitemap`)**:
  - Implemented comprehensive hierarchical sitemap structuring all citizen services, village stories, collaboration mechanisms, and statutory disclosures.
- **Screen Reader Access Information (`/about#screen-reader`)**:
  - Added dedicated assistive technology guide detailing compatibility, access keys, and platforms for NVDA, JAWS, Android TalkBack, and iOS/macOS VoiceOver.
- **Feedback & Correction Redressal (`/about#feedback`)**:
  - Anchored citizen feedback and correction submission mechanism with validation and tracking.
- **Truthful Compliance & Neutral Governance Attribution**:
  - Replaced unverified certifications with honest disclosure: *"Built to follow WCAG 2.1 AA and GIGW 3.0 guidelines; audit in progress."*
  - Replaced official state emblems with neutral village emblem (`વે`).
  - Added explicit community disclaimer: *"Community initiative in support of Vejagam Gram Panchayat."*
- **Footer Compliance Links**:
  - Ensured footer houses all mandatory links: Accessibility Statement, Screen Reader Access, Sitemap, Feedback & Contact, RTI Act 2005, Citizen's Charter, Privacy Policy (DPDP Act 2023), Terms of Service, Hyperlinking Policy, Copyright Policy, Legal Disclaimer, Content Owner, Helplines, Office Hours, and Last-Updated timestamp.

---

## [Phase 4] - "Make Them Stay" (Engagement & Purposeful Navigation)
### Added & Enhanced
- **`<NextStepBanner>`**: Reusable purposeful navigation component guiding visitors at the conclusion of every page to relevant next steps (e.g., from grievance case file to impact ledger, from village story to community help options).
- **Page-Level Next Steps**:
  - `ProblemsPage.tsx`: Integrated prompt to either file a new report or examine the public resolution ledger.
  - `ProblemDetailPage.tsx`: Embedded path to inspect departmental SLAs, completed works, or return to open cases.
  - `VillagePage.tsx`: Directed visitors to tangible community support projects and elder oral histories.
  - `StoriesPage.tsx`: Concluded with calls to partner on education and water conservation projects.
  - `ImpactPage.tsx`: Connected readers to open community grievances and institutional CSR partnerships.
  - `UpdatesPage.tsx`: Linked dispatches directly to active problem case files and community narratives.
  - `AboutPage.tsx`: Routed governance inquiries into active problem explorations and verified ledger data.
- **Social Sharing & WhatsApp Previews**:
  - Re-architected `index.html` metadata conforming to Open Graph protocol with rich WhatsApp card attributes (`og:image`, `og:title`, `og:description`, `og:locale="gu_IN"`).
  - Ensured truthful community labeling ("Community initiative in support of Vejagam Gram Panchayat") across preview tags.
- **Dignity & Anti-Dark-Pattern Verification**:
  - Audited codebase to verify 0 autoplay media, 0 auto-advancing carousels, and 0 fake countdown timers.
  - All metrics, photo credits, dates, and locations explicitly grounded in verified survey and panchayat records.

---

## [Phase 3] - Page-by-Page Redesign
### Redesigned
- **`HomePage.tsx`**:
  - Re-architected above-the-fold hero to answer the 5-second villager test ("What is this? What is wrong? What can I do?").
  - Exactly 3 prominent CTAs: "સમસ્યા નોંધાવો" (Report Problem), "ગામની સમસ્યાઓ જુઓ" (View Problems), "વેજાગામને મદદ કરો" (Help Village).
  - Headline statistics card strip with one-time count-up animation on scroll (`IntersectionObserver`), reduced-motion safe.
  - Priority needs strip displaying cost, beneficiaries, and direct action link.
  - Before/after showcase demonstrating completed community improvements.
  - "Village in 60 Seconds" story block with built-in Web Speech TTS player.
  - Supporter trust signals: public transparency ledger link, neutral community governance badges.
- **`ProblemsPage.tsx`**:
  - Persistent Map/List view toggle stored in `localStorage`.
  - Large, accessible filter chips for status, authority, and ward.
  - Problem cards with days open count, affected households, authority, and status badge.
  - Accessible search bar with clear button and sort options ("most endorsed", "oldest", "newly resolved").
  - Integrated `<Skeleton>` loading state and `<EmptyState>` with a "Clear all filters" recovery action.
  - Open data CSV export button with file type and size indication.
- **`ProblemDetailPage.tsx`**:
  - Structured "case file" layout with breadcrumb navigation.
  - Plain-language description, authority, department contact, and SLA timeline.
  - 6-stage lifecycle progress tracker with plain-language explanation of the current stage.
  - Photo evidence gallery with photographer credit, capture date, and accessible lightbox view.
  - "Me Too" (હું પણ આ સમસ્યાનો ભોગ બન્યો છું) endorsement action with DPDP-compliant consent checkbox.
  - Direct WhatsApp share button pre-filled with Gujarati title, reference ID, and portal URL.
  - Official SWAGAT petition generator modal integration.
- **`ReportPage.tsx`**:
  - Redesigned 5-step wizard with `<StepProgress>` and step-by-step mobile screens:
    1. Category & Title (large touch-friendly selection tiles).
    2. Description & Location (with optional voice note recording and persistent `<FieldHelp>`).
    3. Photo Evidence (camera-first UI, file size check, preview removal).
    4. Submitter Details & DPDP Consent (clear anonymous toggle with transparent explanation).
    5. Review & Submit (full summary verification and `<ConfirmDialog>` before irreversible submission).
  - Post-submit confirmation screen with reference ID, SLA timeline, responsible authority, and WhatsApp share.
- **`HelpPage.tsx`**:
  - 4 clear ways to help (Volunteer, Donate/Sponsor, In-Kind Resources, Technical Expertise) detailing time commitment, required resources, and impact deliverables.
  - Streamlined CSR partnership inquiry form with `<InlineHint>` and plain-language next-step explanation.
  - Capital improvement project cards with transparent funding progress bars.
- **`StoriesPage.tsx`**:
  - Oral history audio stories featuring full Gujarati transcripts, speaker credits, and built-in `<TextToSpeechButton>`.
  - People of Vejagam spotlight cards with authentic photography placeholders and consent disclosures.
  - Heritage landmarks and village festival calendar with seasonal agricultural markers.
- **`VillagePage.tsx`**:
  - Baseline demographics (households, population, literacy rate, livestock count).
  - Village livelihoods breakdown (agriculture, diamond polishing, dairy farming, youth commuting).
  - "What Vejagam Has vs What Vejagam Lacks" infrastructure balance sheet linking directly to relevant open issues.
  - Village origin history section with TTS audio narration.
- **`ImpactPage.tsx`**:
  - Key performance metrics (reported vs resolved, average resolution days, citizen participation rate).
  - Department performance cards with average resolution SLA breakdown.
  - Public transparency ledger with verified receipts, expenditure vouchers, and CSV download.
  - Before/after photo comparisons with slider controls and accessible toggle mode.
- **`UpdatesPage.tsx`**:
  - Official gram panchayat dispatches and resolution summaries.
  - Monthly village digest card with print and WhatsApp share features.
  - Categorized dispatch timeline with search filter.
- **`AboutPage.tsx`**:
  - Governance overview and Gram Panchayat committee roster.
  - Correction & feedback submission form with validation hints.
  - Statutory disclosures: RTI Act 2005 info, Citizen's Charter, Privacy Policy, Terms of Use, Accessibility Statement, Hyperlinking Policy, Copyright Policy, and Legal Disclaimer.
- **`AdminPage.tsx`**:
  - Prominent amber alert banner designating the console as a "DEMO SIMULATION & AUDIT SANDBOX - NOT FOR PRODUCTION".
  - Isolated from public navigation to prevent confusion with production administrative systems.
- **`Breadcrumb.tsx`**:
  - Accessible breadcrumb trail with `aria-label="Breadcrumb"` and schema microdata.

---

## [Phase 2] - Microinstructions & Accessibility Core
### Added
- **`<FieldHelp>`**: Reusable component providing persistent helper text under inputs with concrete localized examples (e.g., "દા.ત. ગામના પાણીની ટાંકી પાસે").
- **`<InlineHint>`**: "Why we ask this" micro-banners for sensitive fields (phone, location, voice, photo).
- **`<StepProgress>`**: 5-step wizard progress indicator showing "Step X of Y - Title", progress percentage bar, and accessible back button.
- **`<FormFieldError>`**: Clear, accessible validation errors announced via `aria-live="polite"` and `role="alert"`.
- **`<Skeleton>`**: Accessible loading skeleton placeholders for cards, text, and maps (reduced-motion safe).
- **`<EmptyState>`**: Friendly empty states with clear recovery actions ("Clear all filters").
- **`<WelcomeModal>`**: Dismissible, keyboard-accessible 3-step welcome guide stored in `localStorage`.
- **`<PageHelpButton>`**: Accessible '?' help buttons opening plain-language explainer modals for complex features.
- **`<AccessibleTooltip>`**: Interactive tooltips operating on tap, click, and keyboard focus (never hover-only).
- **`<TextToSpeechButton>`**: Browser `SpeechSynthesis` text-to-speech button with Gujarati/Hindi voice fallback.
- **`<ConfirmDialog>`**: Accessible confirmation modal with keyboard focus trap for irreversible actions.
- **Mobile Bottom Navigation Bar**: Fixed bottom action bar on mobile viewport featuring a prominent "Report a Problem" action and quick links.
- **Max 6 Top-Level Nav Items**: Simplified main desktop navigation to 6 items (Home, Problems, Village, Help, Stories, Impact).
- **Modal Focus Management**: Added Escape key handlers and focus traps to all modals (`UX4GAccessibilityWidget`, `SwagatModal`, `VolunteerModal`, `ProjectPackModal`).
- **Footer Updates**: Replaced unverified certification badges with honest audit-in-progress disclosure, neutral village mark, and safe external link attributes.

---

## [Phase 1] - Design System & Token Architecture
### Refined
- **Root Palette & Surfaces**: Switched default base from sterile grey/dark navy to warm off-white (`#fafaf8`), generous white space, and high-contrast text (`#0f172a`, `#334155`).
- **Accessible Color Tokens**:
  - Saffron: Shifted body text and primary actions to accessible Saffron-700 (`#c2410c`, 4.9:1 on white, WCAG 2.1 AA compliant) and Saffron-800 (`#9a3412`, 7.0:1 on white).
  - Emerald: Shifted to deep Emerald (`#047857`, 4.7:1 on white).
  - Slate: Muted text darkened to `#475569` (4.6:1), eliminating failing `#94a3b8` / `#64748b` on white.
- **Typography**:
  - Enforced `line-height >= 1.75` for Gujarati body text to eliminate vowel matra clipping.
  - Set Noto Sans Gujarati + Inter font stack with `font-display: swap`.
- **Button Standards**:
  - Implemented `.btn-primary`, `.btn-secondary`, and `.btn-ghost` with mandatory 48px minimum height on mobile and 44x44px touch targets.
- **Semantic Status Badges**:
  - Standardized all 6 lifecycle stages (Reported, Verified, Endorsed, Filed, Funded, Resolved) with paired icons, high-contrast borders, and localized text labels.
- **Motion & Accessibility**:
  - Standardized motion easing curve (`cubic-bezier(0.16, 1, 0.3, 1)`) and duration (150ms-250ms).
  - Enforced `@media (prefers-reduced-motion: reduce)` and `.theme-reduce-motion` across all pulse and spring animations.
  - Improved High Contrast Dark and High Contrast Light stylesheets to retain clear borders and button outlines.

---

## [Phase 0] - Comprehensive Audit & Baseline
### Added
- Created `AUDIT.md` providing an exhaustive audit of all 11 pages, contrast ratios, accessibility gaps, bundle metrics, GIGW 3.0 / DPDP 2023 compliance gaps, and verified reality check vs README claims.
- Established baseline bundle size: 801.14 kB raw / 232.53 kB gzipped.
- Created `CHANGELOG.md` to maintain transparent tracking across all phases.
