# REQUIREMENTS.md (Updated Draft)

## 1) Product Overview
A bilingual (English/Vietnamese) Western astrology web app for general users, with a mobile-first experience and a polished, trustworthy feel.

### Product Goal
Deliver a **real, usable V1** that lets users:
- pick a zodiac sign,
- read daily horoscope content,
- view sign personality overview,
- check basic compatibility,
- switch language instantly between English and Vietnamese.

### Success Criteria (V1)
- Users can complete all core flows without confusion on phone and desktop.
- Language toggle works across all user-facing text.
- Sign selection and preferences persist across visits.
- App is deployable and maintainable by a non-coder on Netlify or Vercel.

---

## 2) Target Users
### Primary Segment
- General users in Vietnam interested in astrology content in Vietnamese.

### Secondary Segment
- International users interested in Western astrology in English.

### User Characteristics
- Mostly casual users.
- Many mobile-first users.
- Expect quick loading, simple navigation, and clear content.
- Trust-oriented framing: entertainment and inspiration, not deterministic life advice.

---

## 3) Platform & Delivery
- Platform: Responsive web app (mobile-first), no native apps in V1.
- Deployment target: Netlify or Vercel.
- Browser support: modern mobile/desktop browsers.
- Architecture should keep content separate from UI so migration to CMS/API is straightforward later.

---

## 4) Core User Flows (V1)
1. User lands on Home.
2. On first visit, app auto-detects browser locale for initial language.
3. User can switch language anytime via clear EN/VI toggle.
4. User picks zodiac sign (or uses remembered favorite/last sign).
5. User views:
   - daily horoscope,
   - sign detail (personality overview),
   - compatibility summary.
6. User can open/share deep links (e.g., Aries today, Aries overview, Aries compatibility).
7. Preferences persist for return visits.

---

## 5) Must-Have Features (V1)
1. **Home Screen**
   - App intro + clear CTA to pick sign.
2. **Zodiac Sign Picker**
   - 12 signs, easy tap targets, mobile friendly.
3. **Language Toggle (EN/VI)**
   - Global, immediate, persistent.
4. **Daily Horoscope Screen**
   - Daily content per sign.
   - Date visible and clear.
   - Daily reset timezone fixed to **UTC+7 (Vietnam time)**.
5. **Zodiac Sign Detail Screen**
   - Personality overview for each sign.
6. **Basic Compatibility Screen**
   - Select two signs and view **short summary only** (no category scores in V1).
7. **Local Persistence**
   - Save preferred language and favorite/last selected sign in local storage.
8. **Friendly Disclaimer**
   - Clear framing that horoscope content is for entertainment and general inspiration.
9. **Shareable Routes**
   - Share links for key pages/routes (daily by sign, overview by sign, compatibility by sign pair).

---

## 6) Non-Goals (V1)
- User accounts / authentication.
- Payments / subscriptions.
- Chat features.
- Heavy admin dashboard.
- Native iOS/Android apps.
- Personalized birth-chart calculations.
- Advanced compatibility scoring categories.
- Light/dark mode toggle.
- Custom analytics implementation.

---

## 7) Visual Style & UX Direction
- Style: modern, elegant, mystical, premium-looking, not overly dark.
- Theme: single premium mystical theme only in V1.
- Palette direction: deep navy / midnight blue base, muted gold, soft violet accents.
- Typography: clean, readable, mobile-first.
- UX principles:
  - clear hierarchy,
  - easy readability,
  - high contrast for accessibility,
  - minimal clutter,
  - touch-first interactions.

---

## 8) Content & Localization Requirements
- Full EN/VI support for all user-facing text in V1 scope.
- Avoid mixed-language UI fragments.
- Keep astrology terminology accurate and natural in both languages.
- **Tone by language:**
  - English: concise, calm, elegant.
  - Vietnamese: warm, slightly poetic, clear, modern.
- Bilingual workflow: human-guided, machine-assisted drafting is allowed.
- Model content to support independent manual editing for EN and VI text.

### V1 Content Source & Structure
- Content source in V1 is owner-provided local content files.
- Horoscope, personality, and compatibility content should live in one clearly labeled content folder.
- Keep file count small and structure simple for non-coder replacement.
- Preferred formats: JSON or TypeScript data files.
- Data/content must be decoupled from UI components.

---

## 9) Performance Expectations
- Fast initial load on mid-range mobile networks.
- Smooth navigation between key screens.
- Lightweight asset strategy.
- Practical target: optimize for good Core Web Vitals on modern phones without over-engineering V1.

---

## 10) Data, Save/Load, and Privacy
- Save locally:
  - selected language,
  - favorite or last selected sign.
- No user account data in V1.
- No sensitive personal data required in V1.
- No custom analytics in core V1.
- Keep architecture open for optional simple analytics later.

---

## 11) Monetization (V1)
- No monetization required by default for V1.
- Keep UI/structure simple; do not add ad/payment systems now.

---

## 12) Technical Constraints (V1)
- Must be easy for non-coder to maintain and redeploy.
- Prefer simple architecture and low operational burden.
- Static/local content in V1 (rare updates expected).
- Design data model/routes so future migration to CMS or API is low-friction.
- Do not pre-architect for accounts, payments, chat, native apps, or heavy admin.

---

## 13) Deployment & Operations
- Deploy on Netlify or Vercel.
- HTTPS by default.
- Production build should run reliably on both mobile and desktop browsers.
- Support a placeholder brand that is easy to replace later (name/logo/theme tokens).

---

## 14) SEO & Accessibility (V1)
### SEO
- Provide a basic SEO-ready structure for bilingual pages and shareable routes.
- Include route-level metadata basics; avoid overbuilding SEO features in V1.

### Accessibility
- Aim for practical accessibility aligned with WCAG 2.1 AA principles where reasonable for V1.
- Ensure readable contrast, keyboard-friendly navigation, and clear tap targets.

---

## 15) Definition of Done (V1)
V1 is done when:
1. All core screens exist and are navigable.
2. EN/VI toggle works on all V1 screens.
3. First visit language defaults from browser locale, then user choice persists.
4. Users can pick signs and view daily horoscope, sign overview, and short compatibility summary.
5. Daily horoscope reset follows UTC+7 (Vietnam time).
6. Friendly entertainment/inspiration disclaimer is visible in relevant content surfaces.
7. Shareable deep links work for daily/overview/compatibility routes.
8. Language and sign preference persist across refresh/return.
9. App is successfully deployed and accessible publicly.
10. UX feels polished and trustworthy on mobile and desktop.
11. Content is fully local, bilingual, and editable in a simple folder structure.
