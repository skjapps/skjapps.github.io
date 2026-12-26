---
version: alpha
name: skjapps
description: Personal site of small apps and toys. Plain type, real images, one accent, honest copy.
colors:
  primary: "#0f0f0f"        # ink: body text, icons, focus inner ring, selected states
  on-primary: "#ffffff"
  surface: "#ffffff"        # paper panel (used at 95% opacity over imagery)
  surface-dark: "#000000"   # dark pages and dark panel
  on-surface-dark: "#f0f0f0"
  neutral: "#c5c5c5"        # button fill
  neutral-hover: "#d6d6d6"
  neutral-active: "#b0b0b0"
  muted: "#6b6b6b"          # secondary text on light (5.3:1 on white)
  muted-dark: "#9a9a9a"     # secondary text on dark (7.5:1 on black)
  line: "#dddddd"           # dividers only, never a control boundary
  accent: "#45c8d4"         # logo cyan: dark backgrounds, outer focus ring, peaks
  link: "#0000ee"
  link-visited: "#551a8b"
  warm:
    oxblood: "#501010"
    mauve: "#b09090"
    stone: "#c0a090"
    slate: "#607070"
    night: "#200000"
typography:
  display:
    fontFamily: "Tiny BoxBitA10, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.2
  display-xl:
    fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.35
  lede:
    fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
  mono:
    fontFamily: "ui-monospace, Menlo, Consolas, Courier New, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 8px
  md: 10px
  lg: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
motion:
  enter:
    duration: 300ms
    timingFunction: ease-out
  flip:
    duration: 300ms
    timingFunction: ease
  hover:
    duration: 150ms
    timingFunction: ease
components:
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    padding: 24px 32px 16px
  panel-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-surface-dark}"
    rounded: "{rounded.lg}"
  button:
    backgroundColor: "{colors.neutral}"
    textColor: "#000000"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 12px 20px
  button-hover:
    backgroundColor: "{colors.neutral-hover}"
  button-icon:
    backgroundColor: "#141414"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    size: 40px
  app-tile:
    backgroundColor: "#ffffffcc"
    rounded: "{rounded.sm}"
    size: 64px
  tab-selected:
    textColor: "{colors.primary}"
  link:
    textColor: "{colors.link}"
---

# DESIGN.md

How skjapps pages should look, read and behave. The goal: a page that looks like **one person made it on purpose**, works for everyone (keyboard, screen reader, zoom, low vision), and doesn't look like it came out of a "modern SaaS landing page" generator.

The tokens above are the source of truth; the prose says when and why to use them. If a case isn't covered, follow **Overview** and pick the plainer option.

> **For agents:** read this whole file before any visual or UI change. Check your result against **Accessibility** and the **Do's and Don'ts** checklist before saying you're done. (Claude Code doesn't load DESIGN.md automatically: reference it from CLAUDE.md or AGENTS.md, e.g. `Read @DESIGN.md before any UI work.`)

This file follows the [DESIGN.md format](https://github.com/google-labs-code/design.md): YAML tokens, then sections in the spec's order. "Accessibility" and "Site notes" are extra sections.

---

## Overview

skjapps is a home screen for things one person made: a student-debt joke calculator, an audio visualiser, a Vista simulator, small games and simulations. People land on it from a link someone sent them, usually on a phone, often in class or at work, and poke at one toy for a minute.

So:

- **It's a toybox, not a product.** Each page is one thing you can see or play with right away. There's no funnel, no pricing and no "get started".
- **Real stuff over decoration.** A real screenshot, a real pixel-art background, a real card deck from the original game. Never a gradient, blob or stock illustration standing in for content.
- **Plain and readable.** Helvetica/Arial, black on white or white on black, links that look like links.
- **One playful thing per page.** The tilting business card, the money bag, the flock you can scare. The rest of the page stays quiet so that one thing stands out.
- **Usable by everyone.** Every control works by keyboard, has a name a screen reader can say, and passes WCAG 2.2 AA contrast. That's part of "done", not an extra.

What already works on [skjapps.github.io](https://skjapps.github.io): the pixel-art home page, Loan Calc, Audio Visualiser, SpaceFlight and Vista. The old purple-gradient Music page was the counter-example, and it has since been redone (see **Site notes**).

---

## Colors

Neutral first. Colour comes from **images and one accent**, not from gradients painted onto the background.

| Token | Job | Never use it for |
|---|---|---|
| `primary` `#0f0f0f` | Body text, icons, selected tab underline, focus inner ring | Large background fills on light pages |
| `surface` `#fff` @ 95% | The one content panel over imagery | Floating card grids |
| `surface-dark` `#000` | Dark pages (Loan Calc, SpaceFlight) | "Slate-950 with a purple glow" |
| `neutral` `#c5c5c5` | Button fill | Text (1.7:1 on white) |
| `muted` `#6b6b6b` | Dates, hints, footers on light | Anything you must read to use the page |
| `muted-dark` `#9a9a9a` | Same, on dark | Light backgrounds |
| `line` `#ddd` | Dividers between list items | The only edge of a control (1.4:1) |
| `accent` `#45c8d4` | On dark: links, peaks, highlights. Everywhere: outer focus ring | **Text or the only indicator on light backgrounds (2.0:1 on white)** |
| `link` `#0000ee` | Links on light, always underlined | Buttons, headings that aren't links |
| `warm.*` | Optional tints sampled from the pixel-art background | Gradients |

**Rules**

- **No violet→indigo, purple→blue or pink→orange gradients.** No gradient backgrounds at all on content pages.
- One accent per page, at most. Cyan is the default. It's for small things, never large fills.
- Links are **blue and underlined** on light, cyan and underlined on dark.
- Dark pages are **true black**.
- Text on images always sits on a panel (see **Elevation & Depth**).
- Every text/background pair you add must pass **Accessibility → Contrast**. Check it, don't eyeball it.

---

## Typography

### Body and UI: Helvetica / Arial

- **One family for everything you read**: body, buttons, inputs, nav and captions all use `typography.body` and friends.
- Not Inter, Geist, Poppins, Manrope, Plus Jakarta, Satoshi or Cal Sans. Those are the AI-template giveaways.
- Weights: **400** for body, **700** for headings and emphasis. No 300 (thin text over a busy background is unreadable) and no blanket 500/600.
- Body **16px**, line-height **1.5**, paragraphs **60–75ch** wide.
- Set sizes in `px` or `rem`, but **never block zoom**: no `user-scalable=no`, no `maximum-scale`.

### Display: the pixel title

The pixel font (Tiny Box) and the pixel SKJAPPS logo are the site's signature.

- Use `typography.display` **only for the page `<h1>` and the logo**, at 26px or larger. Never for body text, buttons, or anything longer than about 4 words.
- The `<h1>` must still be real text (not an image), so screen readers and translation tools can read it. Pixel fonts are hard to read in long runs, which is why the rule is "titles only".
- Pages that don't suit pixel lettering use a bold Helvetica `<h1>`.

### Scale

`small` 13 → `body` 16 → `lede`/`title` 18 → `display` 32 → `display-xl` 48 (only on full-screen single-question pages like Loan Calc). Nothing smaller than 13px. The old 8px footers are gone.

No gradient text, no ALL-CAPS eyebrow labels ("✦ FEATURES"), no 80px hero type.

---

## Layout

- **One centred column** inside one panel, max 980px wide; text blocks max 68ch.
- Headings and the intro line are centred. Body text, lists and forms are **left-aligned**: centred paragraphs are hard to read, especially with dyslexia.
- Spacing uses the `spacing` scale only: `md` inside panels, `xl`–`xxl` between sections.
- Full-screen single-purpose pages are welcome (Loan Calc). Not every page needs a nav bar.
- **Reflow:** every page must work at 320px wide and at 400% zoom without sideways scrolling (except canvases and games, which scale to fit). Check at 375px (phone) and 1280px.
- Sub-pages scroll. Only the home screen is a fixed, non-scrolling layout.
- Simulated-OS pages (Vista) follow the thing they simulate, not these rules. They still have to meet **Accessibility**.

Avoid the template: hero → logo strip → 3 feature cards → testimonial → pricing → CTA banner → 4-column footer.

---

## Elevation & Depth

There are only two surface types. Pick one per element and don't invent a third.

**Paper panel (content).** `components.panel`, near-opaque white over the background image. One panel per page holding everything, with no border and no shadow: the background image is what separates it. The dark variant (`panel-dark`) is for starfield/black pages.

**Frosted bar (chrome only).** The home page's nav, dock and app-drawer overlay:

```css
background: rgba(255,255,255,.2);
backdrop-filter: blur(12px);
border: 1px solid rgba(255,255,255,.3);
border-radius: 15px;
box-shadow: 0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1);
```

- Only over a real image. Frosted glass over a flat gradient is the AI look.
- Never put body text directly on frosted glass. Labels on it must still pass 4.5:1 against the *lightest* part of the image behind them, so add a solid backing if they don't.

---

## Shapes

`rounded.sm` 8px for icon buttons, tiles and inputs · `rounded.md` 10px for text buttons · `rounded.lg` 16px for panels, bars and overlays. Nothing else.

- No `rounded-full` pills for buttons or badges. Round icon buttons, like the drawer's close "×", are fine.
- Icons come from the site's own set: emoji, skeuomorphic app icons, or one simple solid glyph (the house). Not a line-icon set in tinted circles.

---

## Motion & Micro-interaction

- Entrances: one short fade or drop (`motion.enter`), e.g. animate.css `fadeIn` / `bounceInDown` on the home dock.
- One "toy" interaction per page (`motion.flip` for cards, the 3D card tilt, the hawk and flock).
- Animate `transform` and `opacity` only.
- **`prefers-reduced-motion: reduce` turns off** background animation, tilts, flips and auto-running simulations (the flock starts paused). The shared stylesheet does this globally.
- Nothing flashes more than 3 times a second.
- Anything that moves on its own for more than 5 seconds needs a visible Pause.

Avoid: scroll-triggered fade-ups on every section, parallax, marquee logo strips, animated gradient borders, cursor-follow glows, hover-lift-and-glow on every card.

---

## Voice & Content Strategy

The writing is the easiest way to sound human, and the site already does it well:

> "…but as a standalone app (so i can have it on my work laptop lol)."

- First person, casual, honest, a bit self-deprecating. Lowercase "i" and "lol" are fine in body copy.
- Say what it is in one sentence, then why you made it.
- Mention real limits ("it's unsigned, so Windows might warn you").
- Be honest about status: if something isn't released, say "coming soon". Don't link to a 404.
- Button labels are plain verbs: "Play demo", "New game", "Download". Not "Get Started →", "Unlock", "Explore".
- Alt text and labels are written in the same plain voice (see **Accessibility**).
- Footer: `© {year} skjapps. All rights reserved.` at 13px, centred.

Never use: "Unlock", "Elevate", "Seamless", "Supercharge", "Effortlessly", "Your all-in-one…", "Built for the modern…", "✨ Introducing". No em-dash-stacked marketing sentences, no fake stats, no testimonials.

---

## Components

All of these live in `@public/assets/css/skj.css` (static pages) and `@src/components/subpage-shell.tsx` / `@src/components/track.tsx` (Next.js pages). Reuse them; don't restyle per page.

**Page header (every sub-page)**

```
[⌂]            PIXEL TITLE

      One or two plain sentences: what it is, why it exists.

      [real screenshot, or the live toy itself]

Features                      ← h2, left-aligned list
  • short bullet

      Click the icon below to download.   [icon]

               © 2025 skjapps. All rights reserved.
```

- Home link: a solid house icon in the top-left, as a real `<a href="/">` with `aria-label="Home"`. Not "← Back" (history.back() breaks for people who arrived from a shared link).
- A **real screenshot** or the working thing goes right under the intro. Never a placeholder or a broken image.

**Button** (`components.button`): grey, flat, black text, 12×20 padding (≥ 40px tall). The small variant is ≥ 32px tall. Hover gets lighter, active gets darker, and focus uses the ring (see **Accessibility**).

**Icon button** (`components.button-icon`, the home nav "?"): 40×40, always with an `aria-label`.

**App tiles and dock**: 64×64 tiles with real icons. Every tile is a `<button>`/`<a>` with an `aria-label` naming the app, plus a visible label underneath in the drawer.

**Tabs** (Music): a flat row of text buttons with a 2px **ink** underline and bold text on the selected one (two cues, neither colour-only), using `role="tablist"`, `aria-selected`, and ←/→ arrow keys. Not a white pill sliding inside a translucent track.

**Track / media**: native `<audio controls>` with `aria-label="Play {title}"`, plus real cover art or nothing (no gradient square with a speaker icon).

**Canvas toys** (flock, spectrum): `role="img"` with an `aria-label` describing what's shown, real `<label>`ed controls next to them, and a Pause control.

**Download links**: an icon image whose `alt` says what clicking does ("Download SpaceFlight"), plus a sentence of text next to it.

---

## Accessibility

Target: **WCAG 2.2 Level AA** on every page. These checks are part of "done".

### Contrast (checked ratios)

| Pair | Ratio | Use |
|---|---|---|
| ink `#0f0f0f` on white | 19.2:1 | ✅ body text |
| muted `#6b6b6b` on white | 5.3:1 | ✅ secondary text (4.8:1 on the 95% panel) |
| link `#0000ee` on white | 9.4:1 | ✅ links |
| visited `#551a8b` on white | 11.0:1 | ✅ |
| black on button grey `#c5c5c5` | 12.2:1 | ✅ button labels |
| off-white `#f0f0f0` on black | 18.4:1 | ✅ dark-page text |
| muted-dark `#9a9a9a` on black | 7.5:1 | ✅ dark secondary text |
| cyan `#45c8d4` on black | 10.5:1 | ✅ links/accents on dark |
| **cyan `#45c8d4` on white** | **2.0:1** | ❌ never text, never the only indicator on light |
| `#777` on black | 4.7:1 | ⚠️ passes alone, but fails if you also lower opacity (the old Loan Calc hints did) |
| line `#ddd` on white | 1.4:1 | decoration only, never the only edge of a control |

- Normal text needs **4.5:1**; large text (24px, or 18.7px bold) **3:1**; UI parts and focus indicators **3:1** against what's next to them.
- **Opacity counts**: text at `opacity: .5` is a different colour. Check the colour that actually renders.
- Text over images: check against the lightest part, or put it on a panel.
- Don't use colour alone to show state (selected, matched, error). Add weight, an underline, an icon or text.

### Focus

- Every interactive element shows a visible focus ring on `:focus-visible`. Never `outline: none` without a replacement.
- The ring is **3px ink outline, 2px offset, plus a 7px cyan halo** (`box-shadow`). The ink ring passes on light and the cyan passes on dark, so it works on any background (the same idea as GOV.UK's yellow-and-black focus style).
- Focus order follows reading order. Never use a positive `tabindex`.
- Hidden overlays (the app drawer when closed) are taken out of the tab order and hidden from screen readers.

### Names, labels and tooltips

- Every control has an **accessible name**. Icon-only buttons get `aria-label` (and a matching `title` for a mouse tooltip). **`title` alone is not enough**: touch and many screen-reader users never get it.
- Decorative icons inside labelled buttons get `aria-hidden="true"`.
- Form controls sit inside a visible `<label>` (or are tied to one with `for`). Placeholder text isn't a label.
- Images: `alt` describes what the image shows or what clicking it does. Decorative images get `alt=""`. Screenshots get a short description ("SpaceFlight title screen with planets and Play/Quit buttons").
- Dynamic results are announced: game moves and matches, "Copied!", win messages go in an `aria-live="polite"` region or `role="status"`.
- Game pieces say what they are: "Card 5, Jack of spades, matched", not "button".

### Structure

- `<html lang="en">`, one `<h1>` per page, headings in order (h1 → h2), and `<main>` around the panel.
- Use real elements: `<a>` to go somewhere, `<button>` to do something. No clickable `<div>`s.
- Custom widgets (tabs, dialogs) follow the WAI-ARIA Authoring Practices patterns: roles, states, arrow keys, Escape to close.

### Touch and input

- Targets at least **24×24px** (WCAG 2.2 minimum); aim for **40×40** on icon buttons and tiles.
- Everything you can do with a mouse works with a keyboard (Tab, Enter/Space, arrows) and on touch. The hawk in Bird Flocking follows a finger too.
- Never block pinch-zoom.

### Before you ship

1. Tab through the whole page: can you reach and use everything, and always see where you are?
2. Run axe or Lighthouse accessibility, and fix everything above "minor".
3. Spot-check with a screen reader (NVDA on Windows, VoiceOver on iPhone): does each control say what it is?
4. Zoom to 200% and 400%, and check at 320px wide.
5. Turn on reduced motion: does anything still animate?

---

## Do's and Don'ts

**Do**

- Use a real image or flat colour behind content, with one paper panel on top.
- Use Helvetica/Arial for everything you read, and the pixel font for the `<h1>` only.
- Keep links blue and underlined.
- Show the real thing (screenshot, live toy) right under the intro.
- Give every control a name, a visible focus ring and a keyboard path.
- Check contrast with numbers.
- Write like a person.

**Don't: the "AI look" checklist.** If a page has three or more of these, redo it.

- [ ] Violet→indigo / purple→blue / pink→orange gradient anywhere
- [ ] Gradient text on a heading
- [ ] Inter / Geist / Poppins as the main font
- [ ] Frosted-glass cards floating on a gradient (no real image behind)
- [ ] Blurred colour blobs or a dot/grid pattern behind the hero
- [ ] Three equal feature cards, each with a line icon in a tinted circle
- [ ] Pill badge above the headline ("✨ New", "Now in beta")
- [ ] Every corner `rounded-2xl` and every card `shadow-lg`
- [ ] Slate-grey (`#64748b`) body text on white
- [ ] "Get started →" primary CTA with a glow
- [ ] Dark mode = navy/slate with purple glow instead of black
- [ ] Hover effects that lift and glow every card
- [ ] Placeholder or stock illustrations instead of a real screenshot
- [ ] Copy that could describe any product

**Don't: accessibility failures that look fine to a sighted mouse user.**

- [ ] Icon-only button with no `aria-label`
- [ ] `outline: none` with no replacement focus style
- [ ] Cyan (or any light colour) as text or the only state cue on white
- [ ] Grey hint text that's also semi-transparent
- [ ] `user-scalable=no` / `maximum-scale=1`
- [ ] Clickable `<div>` or `<span>`
- [ ] Animation with no reduced-motion fallback or Pause
- [ ] Text smaller than 13px
- [ ] A link or download that 404s

---

## Site notes

What was changed in the design refresh, and what's still open.

| Page | Status |
|---|---|
| **Home** | Geist/Roboto removed (Helvetica stack). Every icon button and tile labelled; drawer is a labelled dialog with Escape to close; drawer routes fixed (`/birdflocking`, `/cardmatch`); pinch-zoom re-enabled. *Open:* Chrome Vis tile still reuses the Audio Vis icon. |
| **Music** | Redone: pixel background + paper panel, pixel title, flat ink-underlined tabs with arrow keys, native audio with labels, newest first, no gradient. Track pages share the shell, with a "Copy link" button. |
| **Loan Calc** | Helvetica stack; hints now inherit the text colour at 70% (was `#777` at 50%, which failed contrast). |
| **Audio Visualiser** | Shared stylesheet, 13px+ footer, real `<p>`/`<h2>` instead of `<p1>`, descriptive alt text. |
| **Chrome Visualiser** | Broken screenshot replaced by a working in-page spectrum demo (plays a track from Music); GitHub link fixed to `ChromeAudioVisualizerExtension` (the old link had the wrong name). |
| **SpaceFlight** | Dark panel; footnote readable at 13px; "Â©" encoding glitch fixed. |
| **Bird Flocking** | Was empty, now a live boids sim with labelled sliders, Pause, Scatter and a pointer/finger hawk. Starts paused with reduced motion. |
| **Card Match** | Was empty, now playable in the browser using the original game's card art and backs, with screen-reader card names and announcements. The Windows download is kept. |
| **Vista** | Untouched (built from a separate repo). |
| **Employabee** | First in the dock. Finished files in `public/employabee`, built from the `browser-only` branch of `skjapps/job-copilot`: replace the whole folder, don't edit it. Has its own look on purpose. |

Shared sub-page styles: `@public/assets/css/skj.css`.
