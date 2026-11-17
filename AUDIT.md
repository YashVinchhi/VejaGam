# Phase 0 — Comprehensive UI/UX, Accessibility & Compliance Audit
**Project**: Vejagam Gram Panchayat Digital Portal (વેજાગામ ગ્રામ પંચાયત)  
**Date**: November 17, 2026  
**Auditor**: Senior Product Designer & Front-End Engineer  
**Status**: Completed — Baseline Established

---

## 1. Executive Summary

The Vejagam Gram Panchayat Digital Portal is an ambitious civic platform aimed at connecting residents, public authorities, and external supporters (NGOs, CSR donors, NRIs). However, an exhaustive audit of the source code (`index.html`, `src/index.css`, `src/main.tsx`, components, pages, and i18n dictionaries) reveals substantial gaps between the portal's stated goals and its real-world implementation.

On rural networks (2G/weak 4G Android devices in Rajkot Taluka), the portal suffers from:
1. **Heavy Initial Bundle Size** (801 kB raw / 232.5 kB gzipped) exceeding the 200 kB budget due to eager bundling of Leaflet, React-Leaflet, and all route components.
2. **Design Mismatch for Low-Literacy Villagers**: A dark, tech-heavy "Obsidian & Saffron" aesthetic reminiscent of a Web3 or crypto dashboard, with dense jargon ("100% Survey Verified", "Deficit: -92% DoT Case", "SLA 48-Hours"), rather than a warm, clear, accessible Gujarati civic tool.
3. **Severe Accessibility & Contrast Failures**: Saffron `#EA580C` text on white backgrounds fails WCAG AA (3.5:1 vs required 4.5:1); Slate-400/500 text fails (2.3:1 - 3.7:1); touch targets under 44x44px; missing focus traps and aria-live announcements.
4. **Compliance Discrepancies**: Claims of official "Government of Gujarat" status and "WCAG 2.1 AA Compliant" badges without verified audits or written Panchayat delegation, risking legal non-compliance under GIGW 3.0 and national emblem guidelines.
5. **Feature Disconnects**: README claims "SMS verification gate", "real-time ping jitter", and "voice recording", which are simulated via local state and timers without real fallbacks or honest disclosures.

---

## 2. Page-by-Page 5-Second Experience & Usability Review

| Page & Route | First 5 Seconds (Visual Impression) | Primary Action | Villager / User Confusion |
|---|---|---|---|
| **Home (`/`)** | Dark navy hero (`#070f1e`), neon badges, floating glass cards, live ticker. Feels like an enterprise dashboard. | 3 competing CTAs: "Help Vejagam", "Report a Problem", "Inspect Open Cases". | High visual noise. A first-time villager cannot immediately tell if this is a government portal, a news site, or a donation campaign. English words appear in Gujarati mode. |
| **The Village (`/village`)** | Dark hero, grid of 6 demographic stat cards, Leaflet map, infrastructure status table. | Read village facts and view amenities. | The Leaflet map downloads ~150 kB immediately on page load even if below the fold. The amenities list uses simple icons without clear explanations of what is functional vs broken. |
| **Problems & Progress (`/problems`)** | Filter pills, search bar, and grid of case cards with status badges and photo thumbnails. | Filter cases by category or switch to Map View. | Filter chips are small on 360px screens. Lifecycle stages (Reported → Resolved) are not explained; villagers do not understand what "Endorsed" or "Filed" means without an explainer. |
| **Problem Detail (`/problems/:id`)** | Official case header, "Me Too" endorsement button, photo gallery, 6-stage tracker, and "SWAGAT Sheet". | Endorse ("Me Too") or generate SWAGAT sheet. | Endorse button triggers a phone number input claiming "SMS verification gate", but there is no SMS backend. SWAGAT letter is printable but has no one-click WhatsApp share or PDF download for mobile users. |
| **Report a Problem (`/report`)** | 5-step wizard header, category icons grid. | Select a category and tap "Next". | No helper text (`<FieldHelp>`) explaining examples of problems. Voice note button shows dummy wave animation without real speech-to-text or recording. GPS fallback to static center happens silently without user consent. |
| **Help Vejagam (`/help`)** | 4 cards ("Fund a Project", "Give Skills", "Partner Up", "Open a Door"), followed by a CSR form. | Select a way to support or fill CSR partnership form. | Villagers feel alienated by corporate CSR jargon; external donors get confused because there is no direct payment gateway or transparent banking escrow info. |
| **Stories & People (`/stories`)** | Audio player cards for village elders Devshibhai and Shantaben, cultural calendar. | Click "Listen" to elder story. | Clicking play runs a simulated CSS equalizer bar with no actual speech synthesis or audio playback. Elder stories lack full Gujarati transcripts. |
| **Impact & Transparency (`/impact`)** | Dense financial statistics, resolution day graphs by department, public ledger, and CSV export. | Inspect public expenses and resolution times. | Ledger items use accounting terms ("allocated", "utilized") without plain-language Gujarati definitions. CSV export downloads raw files not optimized for mobile viewers. |
| **Updates (`/updates`)** | Monthly digest card with print/share buttons, chronological timeline of village dispatches. | Share digest on WhatsApp or print. | WhatsApp share text is plain; dispatches lack category filters or search. |
| **About & Policies (`/about`)** | Grid of governance cards, correction request form, and long text of statutory disclosures. | Submit correction or read policies. | Single giant page with fragmented anchor links (#rti, #charter, #privacy); difficult to navigate on mobile. |
| **Admin Console (`/admin`)** | Moderation table with role switcher (Villager, Sathi, Moderator, Panchayat, SuperAdmin). | Moderate problem statuses. | **CRITICAL LEAK**: Publicly visible and accessible in footer and routes. Anyone can switch roles and modify local storage state. |

---

## 3. Accessibility & Contrast Audit (WCAG 2.1 AA / GIGW 3.0)

### 3.1 Color Contrast Failures
| Foreground Token / Hex | Background Hex | Contrast Ratio | WCAG 2.1 AA Required | Status | Impacted Elements |
|---|---|---|---|---|---|
| Saffron `#EA580C` | White `#FFFFFF` | **3.5:1** | 4.5:1 | **FAIL** | Primary buttons, active tabs, header icons, text links |
| Slate-400 `#94A3B8` | White `#FFFFFF` | **2.3:1** | 4.5:1 | **FAIL** | Card labels, metadata subtitles, table captions |
| Slate-500 `#64748B` | White `#FFFFFF` | **3.7:1** | 4.5:1 | **FAIL** | Body hints, timestamps, footer descriptions |
| Amber `#F59E0B` | Dark Navy `#070F1E` | 8.2:1 | 4.5:1 | **PASS** | Header accents, badges |
| Emerald `#047857` | White `#FFFFFF` | 4.7:1 | 4.5:1 | **PASS** | Status badges, verified text |
| Emerald Light `#10B981`| White `#FFFFFF` | **2.1:1** | 4.5:1 | **FAIL** | Success icons, checkmarks |

### 3.2 High Contrast Modes
- **High Contrast Dark (`theme-high-contrast-dark`)**: Uses `* { background: #000 !important; color: #ffff00 !important; }`. This removes all visual hierarchy, button distinctions, and SVG visibility.
- **High Contrast Light (`theme-high-contrast-light`)**: Inverts colors but overrides borders and outlines indiscriminately.
- **Link Highlighting (`theme-highlight-links`)**: Adds yellow background `#fef08a` to `<a>`, which clashes with buttons styled as links.

### 3.3 Keyboard Navigation & Focus Trapping
- Top bar quick font buttons (`A-`, `A`, `A+`) measure 24x22px — **fails 44x44px minimum touch target**.
- All four modal components (`ProjectPackModal`, `SwagatModal`, `VolunteerModal`, `UX4GAccessibilityWidget`) lack keyboard focus traps (Tab key escapes into background; Escape key does not consistently dismiss; focus does not return to trigger).
- Dynamic error and status updates lack `aria-live="polite"` or `role="alert"`.

---

## 4. Compliance Gaps (GIGW 3.0, RPwD Act 2016, DPDP Act 2023)

1. **Authorship & Emblem Representation**:
   - The portal claims "સત્તાવાર નાગરિક ડિજિટલ પોર્ટલ - ગુજરાત સરકાર" (Official Portal - Govt of Gujarat).
   - Under GIGW 3.0 and the State Emblem of India Act, a community or academic platform cannot use state claims or implies official state authorship without written authorization from the District Collector or Panchayats Department.
   - **Remedy**: Must rebrand to: *"A community digital initiative in support of Vejagam Gram Panchayat"* with a neutral village mark.
2. **Unverified Certification Badges**:
   - Shields in README and footer claim "WCAG 2.1 AA Compliant" and "GIGW 3.0 Compliant".
   - **Remedy**: Must replace with: *"Built to follow WCAG 2.1 AA and GIGW 3.0 guidelines; audit in progress."*
3. **DPDP Act 2023 Requirements**:
   - Report form collects phone numbers and photos without an explicit consent checkbox or plain-language purpose statement.
   - Missing data withdrawal and deletion instructions.
4. **Mandatory GIGW Links Missing Dedicated Pages**:
   - GIGW 3.0 requires dedicated pages for: Accessibility Statement, Screen Reader Access, Feedback/Contact, Sitemap, and Policy documents. Currently, several are collapsed into anchor tags on a single page.

---

## 5. Performance & Network Robustness (Rural 4G / 3G Networks)

1. **Bundle Size**:
   - Current build: `dist/assets/index-C2e4eAuH.js`: **801.14 kB** (232.5 kB gzipped).
   - Exceeds the 200 kB gzipped threshold.
   - Cause: All pages imported statically in `main.tsx`. Leaflet (`leaflet`, `react-leaflet`) is bundled synchronously.
2. **Font Loading**:
   - Google Fonts loaded via synchronous `<link>` in `index.html` blocking initial paint.
   - No `font-display: swap` inline fallback declarations.
3. **Image Loading**:
   - Unsplash photos in `data/index.ts` are loaded at `w=600` without AVIF/WebP alternatives or explicit aspect ratios, inducing Cumulative Layout Shift (CLS).
4. **Offline Capability**:
   - Manifest exists, but there is no Service Worker or offline caching of read-only pages.
   - If a citizen submits a problem while losing connectivity, their draft is lost unless saved to localStorage.

---

## 6. Gujarati Typography & Linguistic Analysis

1. **Line-Height & Clipping**:
   - Gujarati characters have ascenders (e.g., ં, ી, ૂ) and descenders (e.g., ુ, ૃ, ્). With default Tailwind line-heights (`leading-tight`, `leading-snug`), matras get cut off. Body text must maintain `line-height >= 1.7` (`leading-relaxed` or custom token).
2. **Font Fallback**:
   - Fallback is currently set to `Noto Sans Gujarati, Shruti, -apple-system`. On Windows systems where Noto Sans Gujarati is not cached, Shruti renders with irregular letter-spacing.
3. **Numerals**:
   - Inconsistent usage: Stats display Western Arabic digits (1,485, 280), while some text uses Gujarati digits (૧૮૦, ૨૪). Numbers must follow a consistent, accessible format with clear Gujarati labels.
4. **Acronyms**:
   - GWSSB (ગુજરાત પાણી પુરવઠા અને ગટર વ્યવસ્થા બોર્ડ), R&B (માર્ગ અને મકાન વિભાગ), GSRTC (ગુજરાત રાજ્ય માર્ગ વાહન વ્યવહાર નિગમ) are referenced without tooltips or full Gujarati expansions.

---

## 7. Reality Check: Code vs README Claims

| README Claim | Actual Implementation in Code | Verdict | Fix Required |
|---|---|---|---|
| "WCAG 2.1 AA Compliant" | Multiple contrast failures (<4.5:1), touch targets <44px, missing focus traps. | **Unverified Claim** | Update text to "Built to follow WCAG 2.1 AA; audit in progress". Fix contrast and focus traps. |
| "Cellular Bandwidth Diagnostic Lab with Physics-based needle movement" | `setInterval` generating Math.random values (1.2 Mbps). No real network socket or WebRTC ping. | **Simulated** | Add clear note: "Crowdsourced carrier benchmark & field diagnostic lab". |
| "SMS verification gate for Me Too endorsement" | Simple `<input type="tel">` saving to `useState`. No SMS OTP API. | **Simulated** | Remove deceptive "SMS verification" text. Provide honest local phone verification disclaimer. |
| "Voice Recording with Equalizer" | CSS animation toggle; no `MediaRecorder` or Web Speech API integration. | **Simulated** | Implement real Web Speech API / browser `SpeechSynthesis` and audio recording fallback. |
| "Automated GPS coordinate locking" | Calls `navigator.geolocation`, falls back to static lat/lng `[22.27, 70.82]` silently. | **Partial** | Explicitly tell user when GPS is locked vs when village default is used. |

---

## 8. Prioritized Fix Plan

1. **Phase 1: Design System & Color Tokens**:
   - Light, airy base with warm off-white background (`#FAFAF8`).
   - Saffron darkened to `#C2410C` (4.9:1 on white); Emerald tuned to `#047857` (4.7:1); Slate text darkened to `#334155` / `#0F172A`.
   - 48px minimum touch targets on mobile.
   - Gujarati line-height `>= 1.7` and Noto Sans Gujarati typography scale.
   - Semantic status badges with both icons and text labels.
2. **Phase 2: Microinstructions & Accessibility Core**:
   - Implement reusable `<FieldHelp>`, `<InlineHint>`, and `<StepProgress>`.
   - Real browser `SpeechSynthesis` text-to-speech for Gujarati and English.
   - Touch-and-focus tooltips, aria-live announcements, and accessible empty/loading skeletons.
   - Dismissible 3-step first-visit welcome guide.
3. **Phase 3: Page-by-Page Overhaul**:
   - Redesign Home for instant 5-second clarity with real village context.
   - Problems list/map with remembered preferences, large filter chips, and sorted views.
   - Case-file view for Problem Detail with full evidence stack.
   - 5-step mobile-first Report Wizard with camera, voice, and offline draft recovery.
   - Protected Admin console (hidden behind demo flag, marked clearly).
4. **Phase 4: Engagement & Storytelling**:
   - Seamless village storytelling, WhatsApp rich preview meta, transparent timelines.
5. **Phase 5: Statutory Compliance**:
   - Dedicated legal routes (Accessibility Statement, Screen Reader Access, Feedback, Policies).
   - Remove misleading emblems and state claims; adopt neutral community initiative mark.
6. **Phase 6: Performance & Rural Networks**:
   - Route-based lazy loading (`React.lazy`).
   - Lazy load Leaflet only on map views.
   - PWA service worker with offline fallback.
   - Bring JS bundle size under 200 kB gzipped.
