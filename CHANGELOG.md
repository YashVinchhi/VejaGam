# Changelog — Vejagam Gram Panchayat Digital Portal UI/UX Overhaul

All notable changes made during this overhaul are documented in this file by Phase.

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
