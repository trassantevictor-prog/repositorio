---
name: Sovereign Executive Security
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#3a393a'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1c1b1c'
  surface-container: '#201f20'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353436'
  on-surface: '#e5e2e3'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e3'
  inverse-on-surface: '#313031'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c7c6ca'
  on-secondary: '#2f3033'
  secondary-container: '#46464a'
  on-secondary-container: '#b5b4b8'
  tertiary: '#47ea7a'
  on-tertiary: '#003915'
  tertiary-container: '#18cd61'
  on-tertiary-container: '#005021'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e3e2e6'
  secondary-fixed-dim: '#c7c6ca'
  on-secondary-fixed: '#1a1b1f'
  on-secondary-fixed-variant: '#46464a'
  tertiary-fixed: '#66ff8e'
  tertiary-fixed-dim: '#3de273'
  on-tertiary-fixed: '#002109'
  on-tertiary-fixed-variant: '#005322'
  background: '#131314'
  on-background: '#e5e2e3'
  surface-variant: '#353436'
typography:
  display-hero:
    fontFamily: Oswald
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: 0.04em
  display-hero-mobile:
    fontFamily: Oswald
    fontSize: 38px
    fontWeight: '700'
    lineHeight: 46px
    letterSpacing: 0.03em
  headline-lg:
    fontFamily: Oswald
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: 0.03em
  headline-lg-mobile:
    fontFamily: Oswald
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: 0.02em
  headline-md:
    fontFamily: Oswald
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: 0.02em
  headline-sm:
    fontFamily: Oswald
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: 0.01em
  numeral-accent:
    fontFamily: Barlow Condensed
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: 0.05em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Barlow Condensed
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.12em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
The brand personality embodies absolute discretion, military-grade precision, and high-tier executive prestige. Operating within the private security and elite asset management landscape of Southern Brazil, this design system conveys unshakeable authority without overt aggression. 

The aesthetic draws from Modern High-Contrast Minimalism paired with Luxury Architectural Noir:
- **Atmosphere:** Sovereign, impervious, and quiet. It avoids flashing alarms or aggressive visual noise in favor of deep atmospheric blacks, surgical precision, and understated metallic accents.
- **Audience:** High-net-worth individuals, corporate conglomerates, diplomatic figures, and institutional asset owners demanding rigorous security, vetted confidentiality, and uncompromising standards.
- **Emotional Impact:** Absolute peace of mind, structural resilience, elite competence, and calculated exclusivity.

## Colors
The palette is calibrated strictly for high-contrast dark environments, establishing an impenetrable visual hierarchy through tonal discipline.

- **Primary Surface / Deep Black (`#0A0A0B`):** The foundational substrate across all viewports. Eliminates light spill and establishes immediate gravity.
- **Containers / Graphite (`#16171A`):** Applied to cards, panels, modal dialogs, and navigation headers to separate actionable workspaces from the abyss.
- **Primary Accent / Noble Gold (`#D4AF37`):** Reserved for active focus states, primary key actions, section numbering (`01`, `02`), structural hairline dividers, and security verification badges. Transitions to deep antique gold (`#A8841F`) on hover and active click states.
- **Text & Contrast:** 
  - Pure White (`#FFFFFF`) for primary titles, display headings, and core body copy to guarantee zero optical strain.
  - Light Silver (`#C8C8C6`) for secondary meta-data, supporting explanations, and inactive states.
- **Reserved Action Accent / WhatsApp Green (`#25D366`):** Strictly quarantined to the floating direct-connect WhatsApp trigger. It must never bleed into cards, form validations, or badges elsewhere in the platform.
- **Structural Accents:** Hairline container borders utilize `rgba(212, 175, 55, 0.25)` to delineate edge boundaries without creating visual clutter.

## Typography
The typography system marries the imposing architectural cadence of condensed grotesques with the neutral legibility of modern neo-grotesque sans.

- **Headlines & Display:** Set in uppercase Oswald with deliberate tracking to simulate architectural insignias, operational status reports, and military briefings. 
- **Index Numerals (`01`, `02`, `03`):** Rendered using Barlow Condensed at large scales in Noble Gold, functioning as rhythmic markers and navigational waypoints.
- **Body & Continuous Reading:** Inter provides clean, high-legibility execution across multi-paragraph service briefings, contracts, and credential lists at 1.5 line height.
- **Labels & Tags:** Set in Barlow Condensed with wide character tracking (`0.12em`) and mandatory uppercase treatment for an authoritative command structure.

## Layout & Spacing
The layout adheres to a disciplined 12-column grid system built on an 8px modular baseline, optimizing horizontal alignment and vertical cadence.

- **Grid Architecture:** 
  - **Desktop (>= 1200px):** 12 columns, 24px (`1.5rem`) gutters, 32px to 64px max exterior margin, capped at a 1440px reading container.
  - **Tablet (768px - 1199px):** 8 columns, 20px gutters, 24px exterior margin.
  - **Mobile (< 768px):** 4 columns, 16px gutters, 16px outer margin.
- **Rhythm & Structure:** Dense component clusters alternate with deliberate negative space around service dossiers and operational summaries. Section transitions utilize solid hairline dividers rather than soft gradient fades.

## Elevation & Depth
Depth is constructed through tonal layering and structural borders rather than exaggerated drop shadows. The design rejects soft, floaty visual language in favor of grounded, physical mass.

- **Surface Tiers:**
  - `Base`: `#0A0A0B` (Canvas viewport).
  - `Surface 01`: `#16171A` (Cards, drawers, navigation header, data modules).
  - `Surface 02`: `#1F2024` (Sub-cards, hover states, table rows, input wells).
- **Hairline Outlines:** All elevated containers utilize a strict `1px solid rgba(212, 175, 55, 0.25)` outline. This sharp boundary imparts the visual density of cut granite and polished metal.
- **Controlled Shadow:** When overlay components (such as modal sheets or the floating action button) require separation, apply a single deep, diffused ambient shadow: `box-shadow: 0 16px 32px -8px rgba(0, 0, 0, 0.85)`. Glow effects are forbidden except for a discrete `0 0 12px rgba(212, 175, 55, 0.2)` on active interactive gold controls.

## Shapes
Geometry is disciplined and restrained:

- **Buttons & Interactive Tags:** Standardized at 8px (`0.5rem`) border radius, establishing an ergonomic touch profile that retains an engineered, rectangular posture.
- **Cards, Panels & Containers:** Formed with 12px (`0.75rem`) border radius, balancing monolithic solidity with refined modern execution.
- **Floating Contact Controls:** Pure circular geometry for the floating WhatsApp trigger to segregate it completely from structural layout blocks.
- **Separators:** 1px horizontal and vertical stroke lines utilizing `rgba(212, 175, 55, 0.25)` for section partitions and table boundaries.

## Components

### Buttons
- **Primary:** Solid Noble Gold (`#D4AF37`) fill with deep black (`#0A0A0B`) uppercase text in Barlow Condensed (semibold, tracked). Border radius 8px. Hover state shifts background to Antique Gold (`#A8841F`).
- **Secondary / Ghost:** Transparent background with a 1px solid `rgba(212, 175, 55, 0.4)` border and Pure White (`#FFFFFF`) uppercase text. Hover state darkens surface to `#16171A` and elevates border to `#D4AF37`.
- **Destructive / Caution:** Transparent background, muted crimson border (`#8E2828`), silver text.

### Cards & Dossier Modules
- Constructed on Graphite (`#16171A`) with 12px border radius and 1px hairline border in `rgba(212, 175, 55, 0.25)`.
- Internal padding set strictly to 24px desktop / 16px mobile.
- Headers incorporate an integrated gold index counter (`01`, `02`) aligned opposite to the uppercase title.

### Input Fields & Controls
- **Background:** Inset well `#0E0F12` with 8px radius and a 1px border in `#2A2B30`.
- **Text:** Pure White `#FFFFFF` for user input; Muted Silver `#C8C8C6` for placeholders.
- **Focus State:** 1px border transition to `#D4AF37` with zero blurred glow rings; simple, sharp, military precision.
- **Checkboxes & Radios:** Graphite squares/circles with 1px border; checked state features a solid Noble Gold `#D4AF37` fill and black checkmark icon.

### Chips & Status Badges
- 8px radius, tight horizontal padding (10px), uppercase Barlow Condensed (`label-caps`).
- **Standard Protocol Badge:** Subtle graphite fill (`#1E2024`), border in `rgba(212, 175, 55, 0.2)`, gold text.
- **Vetted / Secured Status:** `#0D1E13` background with subdued green text and a fixed 6px solid green status pip.

### Lists & Tables
- Border-separated data lists using 1px `rgba(212, 175, 55, 0.15)` horizontal dividing lines.
- Alternate row striping using `#16171A` and `#121315`.
- Data labels in tracked silver (`#C8C8C6`), data values in crisp white (`#FFFFFF`).

### Floating WhatsApp Action Trigger
- Positioned fixed at bottom-right viewport (24px offset desktop, 16px mobile).
- Pure circular silhouette (56px x 56px) filled with WhatsApp Green (`#25D366`), white brand glyph, and `0 8px 24px rgba(0, 0, 0, 0.7)` ambient elevation.
- This represents the single solitary deployment of green on the page surface, ensuring instant peripheral recognition.