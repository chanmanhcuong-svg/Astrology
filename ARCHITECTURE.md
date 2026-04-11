# ARCHITECTURE.md

## 1) Architectural Goals
- Keep V1 lightweight, understandable, and easy to maintain by a small/non-expert team.
- Deliver a mobile-first, polished bilingual web app (EN/VI) with fast perceived performance.
- Keep business/content logic separate from UI components.
- Keep content local and editable (JSON/TS files) for V1.
- Avoid backend complexity in V1 unless required by future roadmap.
- Support deployment on Netlify or Vercel with minimal ops overhead.

---

## 2) Architecture Options

### Option A — Static SPA (React + Vite + TypeScript + React Router)
**Summary:**
Client-side rendered single-page app with local structured content files, route-based screens, and localStorage for user preferences.

**How it works:**
- Build output is static assets (HTML/CSS/JS) served by Netlify/Vercel.
- App loads local content (bundled JSON/TS modules).
- Routing handled client-side (`/`, `/daily/:sign`, `/sign/:sign`, `/compatibility/:signA/:signB`).
- Language and selected sign persisted via localStorage.

**Pros:**
- Simplest implementation and maintenance.
- Fast dev cycle, low cognitive overhead.
- Easy to keep content and UI separated.
- Great fit for no-backend V1.

**Cons:**
- SEO depends on client rendering + metadata strategy.
- Content updates require rebuild/redeploy.
- Timezone logic handled on client (must test edge cases carefully).

---

### Option B — Hybrid SSR/SSG (Next.js App Router)
**Summary:**
Use framework-level routing and optional pre-rendering for better SEO and potentially better first paint.

**How it works:**
- Pre-render sign and static pages where feasible.
- Still use local content files in V1.
- Optionally add server-side metadata generation per route.

**Pros:**
- Better default SEO and link preview support.
- Good future path toward CMS/API integration.

**Cons:**
- Higher framework complexity for V1.
- More concepts for non-coder/small-team maintenance.
- Higher chance of overbuilding relative to requirements.

---

## 3) Tradeoff Summary
- If priority is **lowest complexity + predictable progress**, Option A wins.
- If priority is **SEO/SSR from day one**, Option B may be better but adds complexity not required for current V1 goals.

---

## 4) Recommended Option
## Recommendation: **Option A (React + Vite + TypeScript SPA)**

### Why
- Best alignment with REQUIREMENTS.md/PLANS.md emphasis: simple, maintainable, no unnecessary backend.
- Supports local bilingual content files and non-coder-friendly updates.
- Works cleanly on Netlify/Vercel with minimal configuration.
- Delivers fast iteration while preserving clean modular boundaries.

### Short rationale
Choose the smallest architecture that fully satisfies V1. A typed SPA with clean module boundaries and local content files minimizes risk, reduces maintenance burden, and keeps future CMS/API migration possible without premature complexity.

---

## 5) Module Boundaries

### `app/` (composition + routing shell)
- App bootstrap, providers, top-level layout, route definitions.
- No domain/business logic.

### `features/` (user-facing capabilities)
- `language-toggle`, `sign-picker`, `daily-horoscope`, `sign-overview`, `compatibility`.
- Feature-level UI + orchestration hooks.

### `domain/` (pure business logic)
- Sign model utilities.
- Compatibility key normalization logic.
- Date boundary utility (UTC+7 daily logic).
- Validation/parsing for content schema.
- Must be framework-agnostic and unit-testable.

### `content/` (local editable data)
- Bilingual EN/VI horoscope/personality/compatibility content.
- Disclaimer copy.
- Prefer few files with explicit naming for non-coder replacement.

### `shared/` (reusable non-domain UI + utilities)
- Common UI components, constants, storage helpers, types.
- Generic utilities only.

---

## 6) State Management Approach

### Local UI state
- Keep in component state (`useState`) where possible.

### App preference state
- Language and selected/favorite sign in a small preferences module.
- Source of truth lifecycle:
  1. Read localStorage on app start.
  2. If missing language, infer from browser locale (EN/VI fallback).
  3. Persist explicit user changes immediately.

### Rule
- No global state library in V1 unless real complexity emerges.

---

## 7) UI / Rendering Approach
- Client-side routing + lazy-loaded route chunks where practical.
- Mobile-first responsive layout.
- Single visual theme (premium mystical), no dark/light toggle in V1.
- Accessible-by-default components (contrast, keyboard focus, clear hit targets).

---

## 8) Data Flow
1. Router resolves route params (sign, sign pair).
2. Domain utilities normalize and validate params.
3. Feature module requests content by canonical IDs.
4. Content module returns language-specific copy.
5. UI renders content and disclaimer.
6. Preference changes (language/sign) are persisted to localStorage.

**Principle:** UI never hardcodes business/content logic; it consumes domain+content outputs.

---

## 9) Asset Organization
- `assets/images/` for static images/illustrations.
- `assets/icons/` for icon sets.
- `assets/fonts/` only if truly necessary (avoid heavy bundles).
- Prefer SVG and optimized images.
- Keep visual tokens centralized (`styles/tokens.*`).

---

## 10) Save/Load Approach
- Use localStorage keys (namespaced):
  - `astro.lang`
  - `astro.sign`
- Write through a small storage adapter:
  - parse/validate values,
  - provide safe defaults,
  - avoid direct localStorage usage in UI components.
- No server persistence in V1.

---

## 11) Testing Strategy

### Unit tests (high value)
- UTC+7 day-boundary utility.
- Sign normalization and compatibility pair key logic.
- Preference storage adapter behavior.

### Integration tests (selective)
- Language toggle + persistence.
- Sign picker navigation + route hydration.
- Deep-link route resolution.

### Manual QA checklist
- Mobile/desktop layout checks.
- EN/VI content correctness and tone consistency.
- Disclaimer visibility on relevant screens.
- Build/preview smoke tests before deployment.

---

## 12) Performance Considerations
- Keep JS bundle small; avoid unnecessary libraries.
- Route-level code splitting where easy.
- Optimize static assets (SVG/webp where appropriate).
- Avoid runtime-heavy animations.
- Cache static assets via platform defaults (Netlify/Vercel).

---

## 13) Extension Strategy (Future)
- Keep content access behind a repository-like abstraction so source can later switch:
  - local files (V1) → CMS/API (future).
- Keep route params canonical and language-agnostic.
- Keep domain logic pure and reusable regardless of content source.

Possible future upgrades (not in V1):
- CMS/API content source.
- Richer SEO metadata generation.
- Optional analytics adapter.
- Expanded content depth.

---

## 14) Intentionally Kept Simple in V1
- No backend/database.
- No authentication/accounts.
- No payments/subscriptions.
- No chat/LLM feature integration.
- No advanced state management library.
- No dark/light mode.
- No heavy admin tools.

---

## 15) Proposed Folder Structure

```text
project-root/
  public/
    favicon.ico
    social-preview.png

  src/
    app/
      App.tsx
      main.tsx
      router.tsx
      providers/
        PreferencesProvider.tsx

    features/
      language-toggle/
        LanguageToggle.tsx
        useLanguage.ts
      sign-picker/
        SignPicker.tsx
      daily-horoscope/
        DailyHoroscopePage.tsx
      sign-overview/
        SignOverviewPage.tsx
      compatibility/
        CompatibilityPage.tsx

    domain/
      astrology/
        signs.ts
        compatibility.ts
      time/
        utc7Day.ts
      content/
        schema.ts
        selectors.ts

    content/
      index.ts
      ui.en.json
      ui.vi.json
      signs.en.json
      signs.vi.json
      daily.en.json
      daily.vi.json
      compatibility.en.json
      compatibility.vi.json
      disclaimer.en.json
      disclaimer.vi.json

    shared/
      components/
        layout/
          Header.tsx
          Footer.tsx
          Screen.tsx
      lib/
        storage/
          preferencesStorage.ts
        routing/
          routeParams.ts
      config/
        constants.ts
      types/
        index.ts

    styles/
      tokens.css
      globals.css

    assets/
      icons/
      images/

  tests/
    unit/
      utc7Day.test.ts
      compatibility.test.ts
      preferencesStorage.test.ts
    integration/
      language-toggle.test.ts
      deep-links.test.ts

  README.md
  REQUIREMENTS.md
  PLANS.md
  ARCHITECTURE.md
```

---

## 16) Naming Conventions
- Use canonical sign IDs in code/routes: `aries`, `taurus`, etc.
- Use kebab-case for route paths; camelCase for JS/TS variables/functions.
- Feature folders use kebab-case; React components use PascalCase.
- Content files use explicit language suffix: `*.en.json`, `*.vi.json`.
- Utility modules should be verb- or intent-based (`getDailyKey`, `normalizePair`).

---

## 17) Rules: Business Logic vs UI Separation
1. UI components must not parse/shape raw content structures.
2. UI components must not implement timezone/business rules.
3. All content selection logic lives in domain/content selectors.
4. All localStorage access goes through storage adapter modules.
5. Route parsing/validation happens before rendering feature UI.
6. Domain modules must be framework-agnostic (no React imports).

---

## 18) Rules to Prevent Codebase Mess
1. Keep PRs milestone-scoped; avoid mixed-purpose changes.
2. Add/update tests for any new domain utility.
3. Avoid new dependencies unless they remove clear complexity.
4. Keep files small and single-purpose.
5. Centralize constants and route definitions.
6. Enforce lint/format checks in CI.
7. No dead feature flags in V1.
8. Prefer deletion over abstraction when uncertain.

---

## 19) Architecture Risks and Honest Notes
- **Risk:** Client-rendered SPA SEO can be weaker than SSR.  
  **Mitigation:** good metadata basics + shareable route structure now; SSR can be future upgrade.

- **Risk:** UTC+7 daily boundary bugs around date transitions.  
  **Mitigation:** isolate utility + focused unit tests.

- **Risk:** Local content file growth becoming hard to maintain.  
  **Mitigation:** consistent schema, small number of files, clear naming, selectors layer.

- **Risk:** Translation quality drift over time.  
  **Mitigation:** human review pass as part of content update checklist.
