---
name: Obsidian Sovereign
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#44474d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#75777e'
  outline-variant: '#c4c6ce'
  surface-tint: '#4d5f7d'
  primary: '#000615'
  on-primary: '#ffffff'
  primary-container: '#0b1f3a'
  on-primary-container: '#7587a7'
  inverse-primary: '#b5c7ea'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#010807'
  on-tertiary: '#ffffff'
  tertiary-container: '#162120'
  on-tertiary-container: '#7d8987'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#b5c7ea'
  on-primary-fixed: '#071c36'
  on-primary-fixed-variant: '#364764'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#d8e5e2'
  tertiary-fixed-dim: '#bcc9c6'
  on-tertiary-fixed: '#121e1c'
  on-tertiary-fixed-variant: '#3d4947'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: 2.75rem
    letterSpacing: -0.025em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: 2.25rem
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.5rem
    fontWeight: '600'
    lineHeight: 2rem
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.25rem
    fontWeight: '600'
    lineHeight: 1.75rem
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.125rem
    fontWeight: '600'
    lineHeight: 1.5rem
    letterSpacing: -0.01em
  title-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '500'
    lineHeight: 1.5rem
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.5rem
  body-md:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.375rem
  body-sm:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.25rem
  label-lg:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '500'
    lineHeight: 1.25rem
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: 1rem
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 0.6875rem
    fontWeight: '600'
    lineHeight: 0.875rem
    letterSpacing: 0.04em
  tabular-figure:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '500'
    lineHeight: 1.25rem
    letterSpacing: 0em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.25rem
  space-xl: 1.5rem
---

## Brand & Style
The design system embodies "quiet luxury" and institutional authority for sovereign investors, family offices, and board directors. The interface evokes discreet stability, unwavering precision, and calm clarity. Drawing inspiration from modern Swiss private wealth custodians and minimalist financial platforms, the aesthetic eliminates visual noise, high-gloss gradients, and decorative distractions. 

The aesthetic is grounded in a refined, minimalist corporate vernacular:
- Monolithic structures defined through architectural 1px hairline rules rather than heavy dropshadows.
- Hyper-controlled information density that balances high-yield tabular financial data with generous, executive-grade negative space.
- Subtle tactile cues—subtle hover states, crisp hairline borders, and muted semantic signaling—delivering an austere yet ultra-polished finish.

## Colors
The palette relies on high-discipline chromatic hierarchy. Saturated colors are strictly quarantined to functional state feedback and micro-interactions.

- **Primary Canvas & Chrome**: The workspace rests on Crisp Canvas (`#F8FAFC`), providing an anti-glare, matte ground that separates effortlessly from Pure White (`#FFFFFF`) card surfaces. Obsidian Navy (`#0B1F3A`) acts as the anchor for global navigation frames, commanding headers, and definitive primary CTAs.
- **Accent Hierarchy**: Muted Emerald-Teal (`#0D9488`) represents active states, verified credentials, and affirmative delta indicators. Soft Mint-Tint (`#F0FDFA`) serves exclusively as an ultra-low-contrast wash for row selections, hover halos, and secondary badge backdrops.
- **Typography Neutrals**: Deep Charcoal (`#0F172A`) commands high-prominence balances and section titles. Muted Slate (`#475569`) provides high legibility for explanatory copy, metadata keys, and table headers. Soft Cool Gray (`#94A3B8`) isolates tertiary timestamps and de-emphasized structural separators.
- **Functional Semantics**: Status indicators must never dominate layout balance. Success (`#10B981`), Warning (`#F59E0B`), and Alert (`#E11D48`) are expressed via 10% opacity tinted pill backgrounds paired with deep foreground glyphs, or isolated 6px geometric dots.

## Typography
The typographic hierarchy merges the geometric poise of Plus Jakarta Sans for executive section titles with the micro-legibility of Inter for continuous data scanning.

- **Data Integrity & Numeric Layouts**: The CSS feature `font-variant-numeric: tabular-nums` (or OpenType `tnum`) is mandatory across all currency units (AED, USD, EUR), ownership percentages, cap table units, share quantities, and identifier keys (e.g., `EMR-004`). Numeric columns must align right, with matching decimal positions.
- **Labels & Microcopy**: Form labels, column headers, and classification pills utilize `label-md` or `label-sm` with a disciplined slight positive tracking (`+0.02em` to `+0.04em`) to maintain sharp character distinction at 11px and 12px sizes.

## Layout & Spacing
The system follows a strict 8-point layout rhythm, supplemented by 4px micro-increments for compact UI metrics (e.g., badge padding, icon gap alignment).

- **Grid Infrastructure**: 
  - **Desktop (1280px+)**: 12-column fluid grid, maximum layout container width capped at 1440px to preserve readability in widescreen terminals. 24px gutters (`gutter`), 32px canvas padding (`margin`).
  - **Tablet (768px - 1279px)**: 8-column layout with 20px gutters and 24px margins. Navigation collates into an off-canvas drawer or streamlined side rail.
  - **Mobile (<768px)**: 4-column layout with 16px gutters (`gutter-mobile`) and 16px margins (`margin-mobile`). Financial data tables convert to stacked key-value disclosure cards.
- **Card Padding Cadence**: Surface cards enforce standard inner padding between 16px (`space-md`) and 20px (`space-lg`), scaling down to 16px uniformly on handheld displays. Element gaps within stacked forms follow an invariant 16px or 24px rhythm.

## Elevation & Depth
Depth is articulated primarily through physical surface transitions and hairline containment rather than cast shadows:

- **Border Architecture**: All elevated surfaces use a crisp 1px hairline boundary in `#E2E8F0` (`rgba(226, 232, 240, 1)`). Hover states on interactive cards shift this border smoothly to `#CBD5E1`.
- **Shadow Profiles**: Drop shadows are ultra-subtle, serving only to gently separate layered content from the `#F8FAFC` canvas:
  - **Flat (Cards/Sections)**: Border only (`1px solid #E2E8F0`), shadow `none` or `0 1px 2px 0 rgba(15, 23, 42, 0.03)`.
  - **Hover / Active Card**: `0 2px 4px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.02)`.
  - **Overlays / Menus / Dialogs**: `0 10px 15px -3px rgba(15, 23, 42, 0.06), 0 4px 6px -4px rgba(15, 23, 42, 0.03)`.
- **Atmospheric Filters**: Floating executive headers or contextual filter bars make selective use of `backdrop-filter: blur(8px)` with an 85% alpha background (`rgba(255, 255, 255, 0.85)`), edged by a bottom hairline rule in `#E2E8F0`.

## Shapes
Geometry is disciplined, precise, and contemporary:
- **Card Containers**: Standard dashboard cards, insight containers, and data blocks utilize a tailored `14px` or `16px` radius (`rounded-lg` / `rounded-xl`).
- **Interactive Controls**: Buttons, select menus, and input fields adhere to `8px` (`rounded-md`) to communicate utilitarian accuracy.
- **Badges & Pills**: Status markers, tag filters, and numeric indicators are fully rounded (`rounded-full`) pills to distinguish metadata tokens cleanly from structural card boundaries.

## Components

### Buttons
- **Primary**: Solid Obsidian Navy (`#0B1F3A`) fill, pure white text, 8px radius, height 40px, padding `0 16px`. Active state darkens to `#071527`. No drop shadow.
- **Secondary / Ghost**: Pure white surface, 1px hairline border in `#E2E8F0`, Deep Charcoal (`#0F172A`) text. Hover state introduces `#F8FAFC` background.
- **Tertiary Accent**: Muted Emerald-Teal (`#0D9488`) fill, pure white text, reserved for decisive completion steps (e.g., "Confirm Capital Call", "Execute Vote").

### Chips & Badges
- **Status Indicators**: Never solid bright blocks. Format as a 22px-tall pill badge with a 6px leading geometric circle:
  - *Paid / Reconciled / Positive*: Background `#ECFDF5`, text `#047857`, 6px indicator `#10B981`.
  - *Pending / Escrow*: Background `#FFFBEB`, text `#B45309`, 6px indicator `#F59E0B`.
  - *Overdue / Attention*: Background `#FFF1F2`, text `#BE123C`, 6px indicator `#E11D48`.
- **Data Chips**: Soft Slate fill (`#F1F5F9`), text `#475569`, 4px padding horizontal, height 20px, font `label-sm`.

### Input Fields & Controls
- **Form Controls**: Height 40px, background `#FFFFFF`, border `1px solid #E2E8F0`, 8px radius. Active focus: crisp 1px ring in `#0D9488` with an ultra-subtle `0 0 0 3px rgba(13, 148, 136, 0.12)` offset outline.
- **Checkboxes & Radios**: 16px dimensions. Unchecked: `#FFFFFF` with `#CBD5E1` border. Checked: solid `#0B1F3A` background with crisp white check glyph. Focus ring matches emerald focus tokens.

### Data Tables & Lists
- **Table Headers**: Height 36px, background `#F8FAFC`, uppercase `label-sm` tracking `+0.04em`, text `#475569`, bottom border `1px solid #E2E8F0`.
- **Rows**: Minimum height 48px, pure white surface, single hairline bottom border in `#F1F5F9`. Hover state shifts row surface to `#F8FAFC`. Selected row highlights with `#F0FDFA` wash and 2px `#0D9488` left accent strip.
- **Figures**: Values right-aligned, rendered in `tabular-figure` weight 500 with Deep Charcoal (`#0F172A`).

### Cards & Panels
- Constructed with `#FFFFFF` background, 14px–16px border-radius, 1px hairline `#E2E8F0` stroke, and 16px–20px internal padding. Headers within cards feature an explicit bottom hairline divider when delineating primary metrics from lower-level transaction logs.