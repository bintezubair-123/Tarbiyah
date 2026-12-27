---
name: "Tarbiyah Design System"
description: "Warm, playful, bilingual (English UI + RTL Urdu content) design system for Tarbiyah, a parenting and child-development Android app for mothers in Pakistan."
---

## Overview

Tarbiyah ("Growing Together, Every Day.") is a warm, approachable, and trustworthy Muslim parenting companion designed for mothers of children aged 3–12 in Pakistan. The visual language blends clean modern mobile minimalism with soft pastel warmth, subtle Islamic geometric patterns, mosque arch silhouettes, crescent motifs, botanical accents, and tactile rounded cards.

- **Brand Personality:** Encouraging, practical, culturally rooted in Muslim family life in Pakistan, calm, and non-judgmental.
- **Target Audience:** Muslim mothers in Pakistan with varying levels of technical comfort, reading on Android smartphones (360×800 reference frame).
- **Bilingual Architecture:** All application navigation, buttons, labels, settings, and system messages are in **English** (LTR, `Nunito`). All parenting articles, Islamic parenting guidance, daily activities, reflection prompts, and educational guidance are exclusively in **authentic Urdu script** (RTL, `Noto Nastaliq Urdu`).
- **Do's and Don'ts:**
  - **Do** use Primary Green (`#138B46`) and Deep Olive (`#245B37`) for primary CTAs, active bottom navigation items, and key progress indicators.
  - **Do** use Warm Cream (`#FFF9EF`), Soft Mint (`#EAF5EC`), Muted Gold (`#D6B56D`), and Soft Terracotta (`#E9A18D`) for cards, Hijri calendar accents, category chips, and culturally appropriate 2D vector illustrations of Muslim mothers and children in modest attire.
  - **Do** apply `dir="rtl"` and right-alignment to all Urdu text blocks with generous line-height (2.1–2.3) so Nastaliq ascenders and descenders never clip.
  - **Don't** use dark backgrounds, heavy gradients, glassmorphism/backdrop-blur, or overly complex multi-column layouts.
  - **Don't** mix Roman Urdu or English phrases inside Urdu parenting paragraphs.
  - **Don't** design guilt-inducing streak counters or competitive leaderboards.

## Colors

The palette pairs Tarbiyah's grounded **Primary Green** (`#138B46`) and **Deep Olive** (`#245B37`) with **Warm Cream** (`#FFF9EF`) and **Soft Mint** (`#EAF5EC`) backgrounds, accented by **Muted Gold** (`#D6B56D`), **Soft Terracotta** (`#E9A18D`), and soft pastel tints.

- **Primary Green & Deep Olive:** Used for primary buttons, active navigation states, links, and growth milestones.
- **Warm Cream & Soft Mint:** Primary app canvas and soft card containers that feel calm and welcoming rather than sterile.
- **Muted Gold & Soft Terracotta:** Used for Hijri calendar highlights, Islamic motif accents, activity cards, category tags, and illustrations, paired with `#26352C` primary text for clear legibility.

```yaml
colors:
  primary-green: "#138B46"
  dark-green: "#245B37"
  soft-mint: "#EAF5EC"
  warm-cream: "#FFF9EF"
  muted-gold: "#D6B56D"
  gold-tint: "#FBF4E2"
  soft-terracotta: "#E9A18D"
  terracotta-tint: "#FCEEE9"
  sunshine-yellow: "#F6C85F"
  soft-coral: "#FF9D91"
  lavender: "#E8E5FA"
  white: "#FFFFFF"
  primary-text: "#26352C"
  secondary-text: "#78847B"
  outline-subtle: "#D9E6D7"
  outline-warm: "#EDE4D3"
  coral-tint: "#FFEDEA"
  yellow-tint: "#FFEFD3"
  success: "#138B46"
  on-success: "#0B0B0B"
  warning: "#B38B27"
  on-warning: "#2A2A2A"
  error: "#B91D20"
  on-error: "#FFFFFF"
  error-container: "#FFEDEA"
  on-error-container: "#690007"
  light:
    primary: "#138B46"
    on-primary: "#0B0B0B"
    primary-container: "#EAF5EC"
    on-primary-container: "#245B37"
    surface: "#FFF9EF"
    on-surface: "#26352C"
    surface-container: "#FFFFFF"
    surface-variant: "#EAF5EC"
    on-surface-variant: "#67716A"
    outline: "#D9E6D7"
```

## Typography

Tarbiyah uses a purposeful bilingual pairing: **Nunito** for friendly, highly legible English UI controls and **Noto Nastaliq Urdu** for authentic, comfortable right-to-left Urdu reading.

```yaml
typography:
  display-lg:
    fontFamily: "Nunito"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.3px
  headline-lg:
    fontFamily: "Nunito"
    fontSize: 24px
    fontWeight: 800
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Nunito"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Nunito"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Nunito"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.2px
  urdu-headline:
    fontFamily: "Noto Nastaliq Urdu"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: 0px
  urdu-title:
    fontFamily: "Noto Nastaliq Urdu"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0px
  urdu-body:
    fontFamily: "Noto Nastaliq Urdu"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  urdu-caption:
    fontFamily: "Noto Nastaliq Urdu"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
```

## Layout & Spacing

Designed primarily for Android smartphones (`360×800 px` reference frame) using a single-column fluid layout with `16px` horizontal page margins and `16px–24px` vertical section spacing. All touch targets (buttons, list rows, bottom navigation tabs, chips) maintain at least `48px` height (`48–54px` for primary buttons) for effortless one-handed tapping.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  page-margin: 16px
  section: 24px
```

## Elevation & Depth

Hierarchy is established through soft tonal layering (`Warm Cream` `#FFF9EF` background with `White` `#FFFFFF` and `Soft Mint` `#EAF5EC` cards) paired with subtle, warm-tinted ambient shadows (`0 4px 16px rgba(38, 53, 44, 0.06)`) and delicate `1px` borders (`#D9E6D7` or `#EDE4D3`). Avoid heavy drop shadows, neon glows, or frosted-glass blurs.

## Shapes

Friendly, rounded geometry defines every surface. Cards use `16px` to `24px` corner radii (`rounded-md` to `rounded-xl`), buttons and inputs use `16px` (`rounded-md`) or pill shapes (`rounded-full`) for chips and badges.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, responsive, and unhurried—like turning the page of a parenting journal. Interactive taps respond within `120ms`, while cards and sheets ease in smoothly without distracting loops. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Warm, empathetic, practical, and encouraging. Celebrate small daily steps ("Every little step matters") and never shame mothers for missed days or streaks.
- **Capitalisation:** Title Case for English screen headings, buttons, and navigation labels; Sentence case for supporting descriptions and helper text.
- **Button & Action Labels:** Clear, action-oriented verbs (`Get Started`, `Create Account`, `Start Activity`, `Mark Complete`, `Save Changes`).
- **Empty, Loading, & Error States:** Always offer a gentle explanation and a single clear next step (`Try Again`, `Explore Articles`).
- **Privacy First:** Never require children's full names or photographs; use age-group tags (`3–5 years`, `6–8 years`, `9–12 years`) and optional nicknames.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Loading** → `@components/loading.html` — `loading-linear`, `loading-linear-2`, `loading-circular`, `loading-circular-2`, `loading-meter`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
