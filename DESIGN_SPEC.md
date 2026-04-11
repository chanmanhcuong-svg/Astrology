# DESIGN_SPEC.md

## 1) Purpose and Scope
This document defines the visual and interaction design specification for V1 of the bilingual (English/Vietnamese) Western astrology web app. It aligns with REQUIREMENTS.md, PLANS.md, and ARCHITECTURE.md and stays within the no-backend, lightweight, mobile-first scope.

---

## 2) Design Goals
1. Deliver a product that feels real, polished, and trustworthy (not a generic template).
2. Balance mystical atmosphere with high readability and calm usability.
3. Keep the interface simple enough for non-coder maintenance and predictable implementation.
4. Ensure bilingual support (EN/VI) feels native and seamless.
5. Prioritize mobile quality while preserving desktop elegance.
6. Avoid heavy visual effects that hurt performance.

---

## 3) Target Emotional Feel
- Calm and reassuring
- Elegant and premium
- Slightly magical / celestial
- Modern and clean
- Warm and approachable (especially Vietnamese tone)

The emotional result should feel like “a thoughtful daily ritual app,” not an arcade-like horoscope site.

---

## 4) Visual Style Keywords
- Modern astrology
- Premium minimalism
- Celestial accents
- Soft glow (subtle)
- Dark-luxe background
- Refined cards
- Quiet confidence
- Readable elegance

---

## 5) Reference Direction (Words Only)
Use these as directional references, not direct imitation:
- Editorial lifestyle app clarity (clean typography + generous spacing).
- Boutique wellness brand tone (calm, premium, soft gradients).
- Modern tarot/meditation UI restraint (subtle symbolism, no visual overload).
- High-end finance/product apps for trust cues (consistency, hierarchy, predictability).

---

## 6) Information Hierarchy
### Global hierarchy priority
1. Current screen purpose/title
2. User’s selected sign and context (date or sign pair)
3. Primary content card (horoscope/detail/compatibility)
4. Secondary actions (change sign, switch language, navigate)
5. Disclaimer / supportive text

### Content hierarchy per screen
- **Top:** title + key contextual indicator
- **Middle:** main card with concise readable content
- **Bottom:** supporting actions + disclaimer

---

## 7) Main Screens / Views

## 7.1 Landing / Home Screen
**Purpose:** Welcome users, establish mood, direct them to pick sign or continue from saved preference.

**Key sections:**
- Hero title + short value statement
- Primary CTA: “Choose Your Sign”
- Secondary quick action if sign exists: “Continue as [Sign]”
- Language toggle visible in header
- Light disclaimer snippet near footer

**Design notes:**
- Keep hero concise; avoid long blocks.
- Background can include subtle celestial texture/gradient, low contrast.

---

## 7.2 Zodiac Sign Selection Screen
**Purpose:** Fast, pleasant sign selection.

**Key sections:**
- Screen title and brief helper text
- 12 sign cards/icons in responsive grid/list
- Selected state clarity
- Optional “save as favorite” or implicit save on selection

**Design notes:**
- Large touch targets.
- Icon + sign name pairing for scanability.
- Keep equal visual weight across all signs.

---

## 7.3 Daily Horoscope Screen
**Purpose:** Core daily reading experience.

**Key sections:**
- Sign + date context (UTC+7-driven day)
- Main horoscope content card
- Subtle section divider for “today’s focus” (optional if content exists)
- Quick actions: change sign, go to details, compatibility
- Friendly entertainment/inspiration disclaimer

**Design notes:**
- Reading comfort is top priority.
- Card width and line length optimized for mobile readability.

---

## 7.4 Zodiac Sign Details Screen
**Purpose:** Provide stable personality overview content.

**Key sections:**
- Sign header (icon, name)
- Personality summary card
- Optional short bullet traits (if content supports)
- CTA to daily horoscope and compatibility

**Design notes:**
- Avoid dense walls of text.
- Use subheadings for scanability.

---

## 7.5 Compatibility Screen
**Purpose:** Show short compatibility summary for sign pair.

**Key sections:**
- Sign pair selector/summary
- Primary compatibility result card (short summary only)
- Swap signs action
- Disclaimer

**Design notes:**
- Keep it concise; avoid score dashboards in V1.
- Make pair state obvious at all times.

---

## 7.6 Settings Area (Language-focused)
**Purpose:** Let user confidently manage language preference.

**Key sections:**
- EN/VI toggle control
- Short explanation that preference is remembered
- Optional link to reset local preferences (if implemented)

**Design notes:**
- Simple utility panel; avoid broad settings scope.

---

## 8) Main UI Components
1. **App Header**
   - Brand placeholder + language toggle + optional compact nav.
2. **Primary Button**
   - Main CTAs, high contrast, consistent height/radius.
3. **Secondary Button / Ghost Button**
   - Lower-priority navigation/actions.
4. **Card Component (Core)**
   - Default container for readings and summaries.
5. **Zodiac Sign Tile**
   - Icon + label + selected/hover/focus states.
6. **Language Toggle**
   - Clear binary segmented control or switch-like pills.
7. **Screen Title Block**
   - Page title, subtitle/context line.
8. **Disclaimer Block**
   - Soft but visible informational text style.
9. **Inline Feedback**
   - Loading placeholders, empty state cards, error banners.

---

## 9) Interaction States
For interactive elements define at least:
- Default
- Hover (desktop)
- Focus visible (keyboard)
- Active/Pressed
- Selected (for sign tiles, segmented controls)
- Disabled

### State behavior principles
- Focus ring must be clearly visible and theme-consistent.
- Selection states should rely on more than color alone.
- Disabled states remain readable (not ultra-faded).

---

## 10) Animation Principles
- Use subtle transitions (100–250ms typical).
- Favor opacity/transform animations over layout thrashing.
- Avoid decorative motion that delays reading.
- Use micro-animations only to confirm state change (selection, toggle, card reveal).
- Respect reduced-motion preferences.

### Recommended motion usage
- Card fade/slide-in on route load (very subtle).
- Toggle/thumb movement for language switch.
- Button press feedback with tiny scale/opacity shift.

---

## 11) Typography Direction
### Font style direction
- Clean sans-serif for primary UI/body.
- Optional elegant display serif for large headings only (sparingly).

### Hierarchy guidance
- H1: clear and confident, not oversized on mobile.
- H2/H3: support scanability in content cards.
- Body: comfortable line-height for reading paragraphs.
- Caption/meta: date, labels, disclaimer support text.

### Readability rules
- Avoid long line length on desktop.
- Maintain strong contrast between text and background.
- Vietnamese diacritics must render clearly at all sizes.

---

## 12) Spacing and Layout Principles
- Mobile-first spacing scale (e.g., 4/8/12/16/24/32).
- Use consistent card padding and vertical rhythm.
- Keep one primary column on mobile; introduce constrained multi-column only on wider screens.
- Preserve generous whitespace around major sections.
- Keep tap targets at least ~44px height.

### Layout container guidance
- Global content max width for readability on desktop.
- Sticky/consistent header behavior should not consume excessive vertical space.

---

## 13) Color Direction
### Core palette direction
- Base: deep navy / midnight blue
- Accent 1: muted gold (highlights, active states)
- Accent 2: soft violet (secondary emphasis)
- Neutrals: cool grays for text hierarchy and dividers

### Usage principles
- Keep large background areas calm and low-noise.
- Use accent colors sparingly for emphasis and interaction cues.
- Ensure body text contrast meets accessibility targets.

### Suggested semantic mapping
- Primary action: muted gold emphasis
- Info/supporting: soft violet tint
- Error: restrained warm red
- Success/confirmation: muted green-blue (subtle)

---

## 14) Accessibility Considerations
- Target practical WCAG 2.1 AA alignment.
- Sufficient contrast for text and controls.
- Keyboard accessible navigation + visible focus states.
- Semantic heading order and landmark usage.
- Tap targets large enough for mobile users.
- Language attributes and text rendering must support EN/VI correctly.
- Avoid conveying meaning by color alone.

---

## 15) Responsive Behavior
### Mobile (primary)
- Single-column flow.
- Prominent CTAs and compact but readable cards.
- Sticky critical actions only when beneficial.

### Tablet
- Increase horizontal breathing room.
- Optionally two-column composition where it helps (e.g., content + side actions).

### Desktop
- Maintain centered readable column width.
- Add whitespace and refined alignment, not extra complexity.

### Responsive rules
- No feature disparity between mobile and desktop for V1 core flows.
- Ensure deep-link pages are fully usable on narrow screens.

---

## 16) Empty / Loading / Error States

### Empty states
- Friendly and actionable copy.
- Example: “Choose your sign to begin.”
- Always provide a clear next step button.

### Loading states
- Use lightweight skeleton blocks/card placeholders.
- Keep loading visuals calm and brief.

### Error states
- Human-readable explanation (no raw technical text).
- Provide retry and fallback navigation actions.
- Preserve selected language/sign context whenever possible.

---

## 17) Premium Feel Without Overcomplication
The product should feel premium through discipline, not heavy effects:
1. Consistent spacing, alignment, and component rhythm.
2. High-quality typography and readable content treatment.
3. Restrained accent color usage and subtle motion.
4. Predictable, smooth interactions with no clutter.
5. Carefully written bilingual microcopy tone.
6. Clean card surfaces with gentle depth (minimal shadows/gradients).
7. Fast loading and responsive behavior (performance = perceived quality).

---

## 18) Bilingual UX Specifics
- Language toggle is always easy to find.
- Switching language should not reset current screen context.
- Sign IDs/routes remain canonical and language-agnostic.
- EN/VI text lengths are expected to differ; components must adapt gracefully.
- Prioritize natural tone over literal translation.

---

## 19) Content Presentation Rules
- Keep astrology copy concise and scannable.
- Break long text into short paragraphs.
- Use optional emphasis lines sparingly (not too many bold highlights).
- Show disclaimer in a consistent style/location on relevant screens.
- Never mix unrelated promotional blocks in core reading flow for V1.

---

## 20) Design QA Checklist (Pre-Implementation / Pre-Release)
1. Does each core screen clearly communicate its purpose in under 2 seconds?
2. Is EN/VI toggle obvious and reliable on every main screen?
3. Are text contrast and type sizes comfortably readable on mobile?
4. Are sign tiles and main buttons easy to tap one-handed?
5. Do loading/error/empty states preserve calm, premium tone?
6. Is animation subtle and supportive, not distracting?
7. Does the interface feel cohesive across home, daily, details, compatibility, and settings?
8. Does visual polish avoid harming performance?

---

## 21) Intentionally Excluded from V1 Design Scope
- Advanced theming (dark/light switch)
- Gamification layers
- Social feed/chat visuals
- Complex data visualization dashboards
- Heavy decorative effects/parallax
- Monetization UI patterns (paywall, ads framework)

These can be explored after V1 validation.
