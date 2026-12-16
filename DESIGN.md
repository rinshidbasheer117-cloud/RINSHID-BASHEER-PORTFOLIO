# DESIGN.md — Rinshid Basheer Portfolio (Zero-Slop Design Specification)

> Design contract authored under the Zero-Slop Design (`zero-slop-design-plugin`) standard.
> Every visual surface, typography role, semantic color token, motion curve, and component boundary is explicit and verifiable.

## 1. Visual Theme & Aesthetic Direction

- **Persona**: Editorial technical portfolio for Rinshid Basheer — creative builder, visual designer, and road cyclist in Dubai.
- **Core Character**: High-contrast obsidian editorial surfaces paired with precision cycling telemetry accents, crisp hairline borders, genuine photography & interactive artwork canvases, and restrained Liquid Glass floating navigation.
- **Dual-Theme Discipline**: Native semantic CSS variables (`--ui-*`) mapped directly into Tailwind v4 `@theme inline` tokens (`bg-canvas`, `bg-surface`, `text-primary`, `border-line`, etc.) supporting both **Night (default)** and **Day** themes with zero `!important` inversion hacks.

## 2. Color System & 60-30-10 Budget

- **60% Neutral Canvas**: Obsidian dark (`#111111`) in Night mode; warm editorial paper (`#F4F1EC`) in Day mode.
- **30% Structural Surfaces & Framing**: Crisp card surfaces (`#171717` / `#FFFFFF`), raised states (`#1F1F1F` / `#FAF9F6`), deep insets (`#0E0E0E` / `#E9E4DC`), and `1px` architectural hairlines (`--ui-line` / `--ui-line-strong`).
- **10% Focal Signal Accent**: Single vermilion accent (`#FF350D` Night / `#C92E12` Day) reserved strictly for primary actions, active navigation indicators, live power readouts, and section indices.

| Semantic Token | Night (`[data-theme="dark"]`) | Day (`[data-theme="light"]`) | Role |
| :--- | :--- | :--- | :--- |
| `--ui-canvas` | `#111111` | `#F4F1EC` | Page canvas background |
| `--ui-surface` | `#171717` | `#FFFFFF` | Primary cards, modals, panels |
| `--ui-surface-raised` | `#1F1F1F` | `#FAF9F6` | Active tab surfaces, floating popovers |
| `--ui-surface-deep` | `#0E0E0E` | `#E9E4DC` | Marquee bands, editorial footer upper band |
| `--ui-inset` | `#0D0D0D` | `#F0ECE5` | Recessed image frames, mockup wells |
| `--ui-primary` | `#F5F5F3` | `#171717` | Headlines, primary copy |
| `--ui-secondary` | `#D5D5D0` | `#4B4945` | Emphasized metadata, list rows |
| `--ui-muted` | `#A8A8A3` | `#55524D` | Body paragraphs |
| `--ui-subtle` | `#858580` | `#66615A` | Secondary labels, coordinates, captions |
| `--ui-accent` | `#FF350D` | `#C92E12` | Primary CTAs, active tabs, signal accents |
| `--ui-accent-soft` | `#FF8A6E` | `#A93018` | High-contrast accent kickers |
| `--ui-accent-foreground` | `#111111` | `#FFFFFF` | Text on solid accent buttons (WCAG AA+) |

- **Photo Scrim Rule**: Captions resting over dark photography gradient scrims (`from-black/80`) always use fixed high-contrast light inks (`text-white`, `text-white/80`, `text-[#FF8A6E]`) so legibility never degrades when switching to Day mode.

## 3. Typography Hierarchy (4 Roles)

| Role | Font Family | Weights | Usage & Rules |
| :--- | :--- | :--- | :--- |
| **Display (`--font-display`)** | `Orbitron` | 700, 800, 900 | `<h1>` main headlines, brand wordmark, banner CTA heading. Uppercase, `tracking-[0.015em]`, `leading-[1.14]`, `text-wrap: balance`. |
| **Subdisplay (`--font-subdisplay`)** | `Barlow Condensed` | 500, 600, 700 | `<h2>`, `<h3>`, `<h4>` section headers, card titles, hero metric figures, mobile nav items. Tight editorial leading (`1.04–1.10`). |
| **Body (`--font-sans`)** | `DM Sans` | 400, 500, 600 | Paragraphs, descriptions, UI labels, form controls. `14px–16px`, `leading-relaxed` (`1.6`). |
| **Technical (`--font-mono`)** | `JetBrains Mono` | 400, 500, 600 | Telemetry readouts, pricing, dates, coordinates, counters, filter counts, mockup headers. Always paired with `tabular-nums`. |

## 4. Layout Grid, Spacing & Radius Math

- **Max Container**: `max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8`.
- **Top Offset**: All page views open with `pt-32 sm:pt-36` to clear the floating navigation bar cleanly with zero overlap.
- **Mobile Portrait Discipline**: On mobile/tablet (`< 1024px`), Work and Selected Work cards stack in a crisp single-column portrait flow (`grid-cols-1 lg:grid-cols-12` / `lg:grid-cols-3`), switching to multi-column desktop layouts only at `lg:` (`1024px+`).
- **Radius Scale**:
  - Outer cards & floating navbar: `rounded-2xl` (`16px`)
  - Inner panels, inputs, buttons, filter bars: `rounded-xl` (`12px`)
  - Segmented filter items & compact inner controls: `rounded-lg` (`8px`)
  - Nested corner rule: $r_{\text{inner}} = r_{\text{outer}} - \text{padding}$.

## 5. Surface, Liquid Glass & Artwork Rules

- **Liquid Glass Restraint**: `.liquid-glass-nav` (translucent frosted backdrop blur + top specular inset highlight) is reserved strictly for floating navigation chrome (`Navbar` on scroll, `LightboxModal` controls). Never apply glass-on-glass or frosted glass to content cards or tables.
- **Zero Ambient Glow Blobs**: Content cards and UI mockups rely on crisp `1px` borders, solid obsidian/editorial surfaces, and subtle pointer-tracked sheen — never floating blurred neon orbs.
- **Artwork Canvases**:
  - `ParticlePosterEffect`: Directional particle drift + burst field paired strictly with the point-cloud cyclist poster (`ASSETS.particleCyclist`).
  - `OrbitalFlowEffect`: Rotational star-trail flow ribbons paired strictly with the sharp orbital long-exposure composite (`ASSETS.starTrailBike`).
  - `FooterHorizonCanvas`: Full-bleed dark geodesic dome horizon with crimson mist in the footer (strictly decorative — zero video play/mute buttons).

## 6. Motion Physics & Accessibility

- **Timing Tokens (`src/lib/motionTokens.ts`)**:
  - `xs`: `100ms` (pointer press tactile scale `0.975`)
  - `sm`: `150ms` (exits & collapses)
  - `md`: `200ms` (hover shifts, accordions, popovers)
  - `lg`: `350ms` (card/modal reveals)
  - `xl`: `500ms` (directional page handoffs)
- **Curves**: `expoOut` (`[0.16, 1, 0.3, 1]`) for arrivals; `exit` (`[0.4, 0, 1, 1]`) for departures; `MOTION_SPRING.tactile` (`stiffness: 420, damping: 32, mass: 0.7`) for shared `layoutId` tab underlines and filter segments.
- **Reduced Motion**: Both OS `prefers-reduced-motion: reduce` and the in-app `Motion` toggle disable all spatial transforms, parallax, canvas animation loops, and marquee motion while preserving instant color/focus feedback.

## 7. Zero-Slop Guardrails (Do's & Don'ts)

- **DO** use semantic theme tokens (`bg-surface`, `text-primary`, `border-line`) across every page and modal.
- **DO** render tabular data, currency, telemetry metrics, and counts in `font-mono tabular-nums`.
- **DO** keep all single-line controls `whitespace-nowrap shrink-0` with $\ge 44\text{px}$ (`min-h-11`) touch targets.
- **DO NOT** add floating blurred gradient orbs (`blur-[90px]`/`blur-[110px]`) inside cards or mockups.
- **DO NOT** prefix table rows, status labels, or loader kickers with decorative `w-2 h-2 rounded-full` status dots.
- **DO NOT** wrap static metadata tags or category labels in boxed pill chips — use clean typographic separators (`·`) or integrated header bars.
- **DO NOT** use `!important` CSS theme-inversion overrides.
- **DO NOT** add video player UI (play/pause/mute overlays) on atmospheric footer canvases.
