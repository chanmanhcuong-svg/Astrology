# PLANS.md

## Project Execution Plan (Based on REQUIREMENTS.md)

## Guiding Principles
- Keep V1 small, testable, and deployable.
- Deliver a working vertical slice early (real navigation + real bilingual content + persistence).
- Keep content/data separated from UI to support future CMS/API migration.
- Prefer clear file structure and non-coder-friendly content updates.
- Avoid scope creep: no accounts, payments, chat, native apps, heavy admin, advanced compatibility scoring, dark/light theme, or custom analytics in V1.

---

## Recommended Implementation Order
1. Milestone 1: Project setup and app shell
2. Milestone 2: Bilingual language system
3. Milestone 3: Zodiac sign selection flow (vertical slice complete)
4. Milestone 4: Horoscope content screens
5. Milestone 5: Compatibility and sign detail screens
6. Milestone 6: Styling, polish, and responsive behavior
7. Milestone 7: QA, bug fixing, and deployment readiness

---

## Review Stop Points (Recommended)
- **Stop Point A (after Milestone 2):** confirm language UX, terminology tone, and translation structure.
- **Stop Point B (after Milestone 3):** confirm vertical slice feels usable and preference persistence behavior is correct.
- **Stop Point C (after Milestone 5):** confirm content quality, route structure, and disclaimer placement.
- **Stop Point D (after Milestone 6):** approve visual polish and mobile responsiveness before final QA/deploy.

---

## Milestone 1 — Project Setup and App Shell
### Goal
Create a stable foundation with clear architecture, routing shell, and content folder conventions.

### Scope
- Initialize project and base toolchain.
- Set up app shell layout (header, main content region, footer/disclaimer area).
- Add route scaffolding for Home, Daily, Sign Overview, Compatibility.
- Define content folder structure and starter data contracts.
- Add placeholder brand tokens (easy to replace later).

### Files or Modules Likely to Be Created/Changed
- `package.json`, lockfile, tooling configs.
- `src/main.*`, `src/App.*`
- `src/routes/*`
- `src/components/layout/*`
- `src/content/*` (or `content/*`) with placeholder structured files.
- `README.md` setup/deploy notes.

### Dependencies
- REQUIREMENTS.md approved as source of truth.

### Acceptance Criteria
- App boots locally with route placeholders.
- Route paths exist for home, daily-by-sign, overview-by-sign, compatibility-by-sign-pair.
- Content folder exists and is clearly separated from UI code.
- Base layout renders correctly on mobile and desktop viewport sizes.

### Verification Commands
- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview` (or equivalent)

### Likely Risks
- Early over-engineering of architecture.
- Unclear folder naming causing future non-coder confusion.

### Fallback / Simplification Option
- Use minimal framework defaults and a small route tree.
- Keep one content root folder with few files and explicit naming.

---

## Milestone 2 — Bilingual Language System
### Goal
Implement EN/VI language behavior with first-visit locale detection and persistent manual override.

### Scope
- Add translation layer for static UI strings.
- Detect browser locale on first visit and set initial language.
- Add global EN/VI toggle visible on all main screens.
- Persist chosen language in localStorage.
- Ensure content model supports separate EN and VI fields.

### Files or Modules Likely to Be Created/Changed
- `src/i18n/*` or `src/lib/i18n/*`
- `src/components/LanguageToggle.*`
- `src/state/preferences.*` or equivalent storage utility
- `src/content/*` bilingual schema updates
- Main layout/header integration for toggle

### Dependencies
- Milestone 1 complete (layout + routing + content structure).

### Acceptance Criteria
- First visit defaults language from browser locale.
- User can switch EN/VI on any screen.
- Language choice persists after refresh and revisit.
- No mixed-language fragments on implemented screens.
- EN tone feels concise/calm; VI tone feels warm/clear.

### Verification Commands
- `npm run dev`
- `npm run build`
- `npm run lint` (if configured)

### Likely Risks
- Inconsistent translation key usage.
- Locale auto-detect overriding explicit user choice.

### Fallback / Simplification Option
- Start with a small explicit translation dictionary per route.
- Lock override precedence: localStorage choice always wins after first visit.

---

## Milestone 3 — Zodiac Sign Selection Flow (Vertical Slice)
### Goal
Deliver first complete user journey: home → pick sign → view functional sign-specific page with persisted preference.

### Scope
- Build sign picker UI with 12 signs and touch-friendly targets.
- Persist favorite/last selected sign in localStorage.
- Wire sign selection to route navigation.
- Ensure deep-link routes work when loaded directly.

### Files or Modules Likely to Be Created/Changed
- `src/components/SignPicker.*`
- `src/data/signs.*` or `src/content/signs.*`
- `src/state/preferences.*`
- Route handlers/pages for sign-aware pages

### Dependencies
- Milestone 2 complete (language + persistence utilities).

### Acceptance Criteria
- User can select any of 12 signs and navigate to sign-specific route.
- Selected sign persists across refresh/revisit.
- Deep links for sign routes load correctly without manual re-selection.
- Mobile tap targets are usable and readable.

### Verification Commands
- `npm run dev`
- `npm run build`
- `npm run test` (if configured)

### Likely Risks
- Route parameter mismatches (localized names vs canonical sign IDs).
- Local storage schema drift over time.

### Fallback / Simplification Option
- Use canonical sign IDs (e.g., `aries`, `taurus`) only in routes/data.
- Map localized display names in UI only.

---

## Milestone 4 — Horoscope Content Screens
### Goal
Implement daily horoscope screen with UTC+7 daily rule and friendly disclaimer framing.

### Scope
- Create daily horoscope page for each sign.
- Show visible date context aligned to UTC+7 reset.
- Load horoscope copy from local bilingual content files.
- Add disclaimer text in relevant content surfaces.

### Files or Modules Likely to Be Created/Changed
- `src/routes/daily/*`
- `src/content/horoscope.*` (EN/VI structured content)
- `src/lib/date/*` (UTC+7 date boundary utility)
- Shared disclaimer component/content block

### Dependencies
- Milestone 3 complete (sign flow + deep links + persistence).

### Acceptance Criteria
- Daily horoscope renders correctly for selected sign in EN/VI.
- Date displayed follows UTC+7 logic.
- Disclaimer appears in a clear, friendly manner.
- Page is shareable via deep link.

### Verification Commands
- `npm run dev`
- `npm run build`
- `npm run test` (if date utility tests exist)

### Likely Risks
- Timezone edge-case bugs around day transitions.
- Content structure becoming hard to edit manually.

### Fallback / Simplification Option
- Centralize timezone calculations in one utility only.
- Keep horoscope data flat and explicit by sign/date key where practical.

---

## Milestone 5 — Compatibility and Sign Detail Screens
### Goal
Complete core content surfaces: sign overview and short compatibility summaries.

### Scope
- Build sign detail (personality overview) pages.
- Build compatibility page for sign pairs with short summary only.
- Ensure bilingual content coverage and deep-link support.

### Files or Modules Likely to Be Created/Changed
- `src/routes/sign/*`
- `src/routes/compatibility/*`
- `src/content/personality.*`
- `src/content/compatibility.*`
- Shared content rendering components

### Dependencies
- Milestone 4 complete (content pipeline + bilingual + routing patterns).

### Acceptance Criteria
- Every sign has overview content in EN/VI.
- Compatibility supports sign-pair route and returns short summary only.
- Deep links work for overview and compatibility screens.
- No advanced scoring/categories introduced.

### Verification Commands
- `npm run dev`
- `npm run build`
- `npm run lint`

### Likely Risks
- Combinational complexity for sign-pair content.
- Inconsistent tone/quality between EN and VI copy.

### Fallback / Simplification Option
- Use normalized pair key strategy (canonical ordering).
- Start with concise compatibility templates and refine wording later.

---

## Milestone 6 — Styling, Polish, and Responsive Behavior
### Goal
Apply final visual direction and usability polish for production-like feel.

### Scope
- Implement premium mystical theme (single mode only).
- Apply palette tokens (deep navy/midnight blue, muted gold, soft violet).
- Improve spacing, typography, and hierarchy for mobile-first readability.
- Validate responsiveness across common phone + desktop breakpoints.
- Ensure accessibility basics (contrast, keyboard navigation, tap targets).

### Files or Modules Likely to Be Created/Changed
- Global styles/theme tokens (`src/styles/*`)
- Layout and page component styles
- Reusable UI components (buttons, cards, headers)

### Dependencies
- Milestones 1–5 complete with functional content screens.

### Acceptance Criteria
- Visual style matches agreed premium mystical direction.
- Mobile UX is clean, readable, and touch friendly.
- Desktop layout remains polished and consistent.
- No dark/light mode toggle added.
- Accessibility checks pass at practical WCAG 2.1 AA level.

### Verification Commands
- `npm run dev`
- `npm run build`
- `npm run lint`

### Likely Risks
- Over-styling reducing readability/performance.
- Inconsistent spacing/typography across pages.

### Fallback / Simplification Option
- Adopt a minimal design system with limited component variants.
- Prefer readability and consistency over decorative effects.

---

## Milestone 7 — QA, Bug Fixing, and Deployment Readiness
### Goal
Stabilize, validate acceptance criteria end-to-end, and prepare clean deployment to Netlify/Vercel.

### Scope
- End-to-end manual QA for all core flows/routes.
- Fix functional, localization, and responsive issues.
- Validate persistence, deep links, UTC+7 behavior, disclaimers.
- Add deployment configs and environment notes.
- Final pass on SEO basics and metadata on core routes.

### Files or Modules Likely to Be Created/Changed
- Route/page files as bugs are fixed
- Metadata helpers/config
- Deployment docs/config (`README.md`, Netlify/Vercel config as needed)

### Dependencies
- Milestones 1–6 complete.

### Acceptance Criteria
- All V1 Definition of Done items in REQUIREMENTS.md are satisfied.
- Build succeeds and production preview works.
- Core flows verified on mobile and desktop browsers.
- No blocked critical defects remain.

### Verification Commands
- `npm run build`
- `npm run preview`
- `npm run lint`
- `npm run test` (if present)

### Likely Risks
- Late discovery of route/content edge cases.
- Deployment-specific issues (rewrite rules for deep links).

### Fallback / Simplification Option
- Reduce non-critical visual polish tasks.
- Add minimal route fallback/rewrite configuration for SPA deep links.

---

## Progress Verification Model (Across All Milestones)
- Each milestone closes only when acceptance criteria are demonstrated in running app + build output.
- Keep milestone PRs small and focused; avoid mixing unrelated changes.
- Maintain a simple checklist per milestone in PR description:
  - Goal complete
  - Scope complete
  - Acceptance criteria met
  - Verification commands run
  - Known risks/follow-ups documented

---

## What Should NOT Be Built Yet (Scope Control)
- Accounts/authentication
- Payments/subscriptions
- Chat or AI conversational features
- Native iOS/Android app
- Heavy admin dashboard/CMS integration
- Advanced compatibility scoring/categories
- Dark/light mode switching
- Custom analytics pipeline
- Complex personalization (birth-chart engine, push notifications)

(Any of the above can be tracked as optional post-V1 roadmap items.)
