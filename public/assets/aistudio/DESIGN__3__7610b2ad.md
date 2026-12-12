---
version: "alpha"
name: "Tabella Phenomenon"
description: "Reference design from a website capture. Computed values and representative element roles remain draft."
x-zsd:
  profile: "0.1"
  kind: "reference"
  source:
    method: "generated"
    url: "https://tabella-phenomenon.netlify.app/"
    captured: "2026-10-06"
  review:
    status: "draft"
  unresolved:
    - "Role assignments use representative DOM elements and need visual inspection."
    - "Audience, design rationale, alternate routes, and theme coverage need inspection."
    - "Interaction states, keyboard behavior, and reduced motion need direct inspection."
    - "Color counts and font declarations do not establish semantic roles."
  layout:
    desktop-viewport: "1440px"
    desktop-content-width: "1440px"
    desktop-display: "block"
    mobile-viewport: "390px"
    mobile-content-width: "390px"
  evidence:
    method: "computed-style"
    scope: "Computed styles and representative visible elements. Overlay containers were excluded from role sampling. No interaction-state or visual fidelity review."
    selectors:
      colors.primary: "html > body > div > div > header > div > button"
      colors.on-primary: "html > body > div > div > header > div > button"
      colors.surface: "html > body > div > div > main > div > div > div > div:nth-of-type(1) > div:nth-of-type(2) > p"
      colors.on-surface: "html > body > div > div > main > div > div > div > div:nth-of-type(1) > div:nth-of-type(2) > p"
      typography.headline-lg: "html > body > div > div > main > div > div > div > div:nth-of-type(1) > div:nth-of-type(1) > h1"
      typography.body-md: "html > body > div > div > main > div > div > div > div:nth-of-type(1) > div:nth-of-type(2) > p"
      typography.label-md: "html > body > div > div > header > div > button"
      typography.headline-md: "html > body > div > div > main > div > section:nth-of-type(1) > div > div > div:nth-of-type(1) > h2"
    viewports:
      - {"width": 1440, "height": 900}
      - {"width": 390, "height": 664}
    mobile-typography:
      headline:
        fontFamily: "\"Red Hat Display\", sans-serif"
        fontSize: "28px"
        fontWeight: 500
        lineHeight: 1.2
        letterSpacing: "0px"
      body:
        fontFamily: "\"Red Hat Display\", sans-serif"
        fontSize: "16px"
        fontWeight: 400
        lineHeight: 1.5
        letterSpacing: "0px"
      action:
        fontFamily: "\"Red Hat Display\", sans-serif"
        fontSize: "16px"
        fontWeight: 400
        lineHeight: 1.5
        letterSpacing: "0px"
    imagery:
      images: 39
      canvases: 0
      svg: 48
    action-label: "Get Started"
  motion:
    action-transition:
      duration: "0.2s, 0.2s"
      timing: "ease, ease"
  elevation:
    action-shadow: "none"
colors:
  primary: "#2D2D2D"
  on-primary: "#FFFFFF"
  surface: "#ECEBE8"
  on-surface: "#000000"
typography:
  headline-lg:
    fontFamily: "\"Red Hat Display\", sans-serif"
    fontSize: "57.9995px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0px"
  body-md:
    fontFamily: "\"Red Hat Display\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0px"
  label-md:
    fontFamily: "\"Red Hat Display\", sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0px"
  headline-md:
    fontFamily: "\"Red Hat Display\", sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0px"
spacing:
  space-1: "1px"
  space-2: "2px"
  space-3: "8px"
  space-4: "10.08px"
  space-5: "12px"
  space-6: "12.96px"
  space-7: "16px"
  space-8: "24px"
  space-9: "28px"
  space-10: "32px"
  space-11: "40px"
  space-12: "44px"
  action-x: "24px"
  action-y: "12.96px"
  control-height: "45px"
rounded:
  action: "30px"
components:
  action-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    height: "{spacing.control-height}"
    rounded: "{rounded.action}"
---

# Tabella Phenomenon

## Overview

A reference record of the captured page. Values come from visible elements and computed styles at the recorded viewports.
Role assignments remain draft. Compare the record with the source screenshots before use.

## Colors

- `primary`: Use for the sampled action surface.
- `on-primary`: Use for text on the sampled action.
- `surface`: Use for the surface under the sampled body text.
- `on-surface`: Use for the sampled body text.

## Typography

- `headline-lg`: Use for the sampled page title.
- `body-md`: Use for the sampled body text.
- `label-md`: Use for the sampled action label.
- `headline-md`: Use for the sampled section title.

## Layout

`x-zsd.layout.desktop-content-width` records the sampled main element width.
`x-zsd.layout.desktop-viewport` records its viewport.
Spacing tokens record observed intervals. They do not establish an approved spacing scale.

### Responsive behavior

Compare `x-zsd.layout.mobile-content-width` at `x-zsd.layout.mobile-viewport` with the desktop observation.
Intermediate widths, overflow rules, and layout breakpoints need direct inspection.

## Elevation & Depth

`x-zsd.elevation.action-shadow` records the sampled action shadow. Other depth rules need direct inspection.

## Shapes

- `action`: Use for the sampled action radius.

## Components

### Action

Use `action-primary` for the representative action. Use `action-x` and `action-y` for its horizontal and vertical padding.
Use `control-height` for its observed height.
Hover, focus, pressed, disabled, loading, empty, error, and success states need direct inspection.

## Do's and Don'ts

- Do keep the source URL and capture date with this reference.
- Do compare representative roles with the source screenshots.
- Do keep missing behavior explicit.
- Do not substitute the plugin starter values.
- Do not treat a format check as visual approval.
- Do not infer interaction behavior from static screenshots.

## Motion

`x-zsd.motion.action-transition` records the sampled action transition. Animation timing and reduced motion need direct inspection.

## Iconography

Icon sources and stroke rules need direct inspection.

## Imagery

`x-zsd.evidence.imagery` records counts for images and graphics. Image treatment and crop rules need direct inspection.

## Accessibility

Token contrast checks apply to the sampled pairs. Keyboard paths, labels, and screen reader behavior need direct inspection.
This reference does not establish accessibility conformance.
