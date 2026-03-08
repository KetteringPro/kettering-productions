# Kettering Productions — Site Update Spec
**For Claude Code execution against existing Next.js codebase**

---

## Overview

Transform ketteringproductions.com from a single-project showcase into a 3-pillar production company portfolio. Preserve the existing *It'll Be Fine* page entirely — it becomes one of three pillar destinations.

---

## Site Architecture

```
ketteringproductions.com/           ← NEW: Productions umbrella landing page
ketteringproductions.com/itll-be-fine       ← EXISTING: Preserve as-is
ketteringproductions.com/tangled-waters     ← NEW: Pillar page
ketteringproductions.com/wtf-just-happened  ← NEW: Pillar page
```

---

## Design Principles

Match existing aesthetic exactly:
- Black background (#000 or very near black)
- White/off-white typography
- Italic serif or script font for titles (match existing Kettering Productions logo style)
- Minimal, cinematic, editorial feel
- No cards, no boxes — open layout with generous whitespace
- Subtle text animations on load (match existing page feel)
- Mobile-first responsive

Do NOT introduce:
- New color schemes
- Card-based layouts
- Navigation bars that feel corporate
- Generic SaaS aesthetics

---

## Page 1: New Homepage (ketteringproductions.com/)

### Header
- Kettering Productions logo/wordmark (existing asset — reuse)
- Tagline: *"Same universe. Different vessels."*

### 3 Pillar Tiles
Three clickable sections, stacked or side-by-side (responsive). Each tile:
- Series/book title
- Genre line
- 1-line hook
- "Explore →" link to pillar page

**Tile 1 — It'll Be Fine.**
- Genre: 8-Season Scripted Dramedy
- Hook: *Bad Ideas. Bigger Adventures.*
- Link: /itll-be-fine

**Tile 2 — Tangled Waters**
- Genre: 4-Season Scripted Mystery Dramedy
- Hook: *What happens at sea… doesn't always come back.*
- Link: /tangled-waters

**Tile 3 — WTF Just Happened**
- Genre: Four-Book Fiction Series
- Hook: *Fiction. Loosely. Don't ask questions.*
- Link: /wtf-just-happened

### Footer
- © 2026 Kettering Productions LLC
- info@ketteringproductions.com
- www.KetteringProductions.com

---

## Page 2: It'll Be Fine (/itll-be-fine)

This page absorbs ALL content from the original homepage. Nothing gets lost.

**Preserve completely:**
- Hero copy: *"Everything below actually happened. Every escalation is documented."*
- Scene-setting lines: *"Connection built through FaceTime. Story views as surveillance. Leaving someone on unread as a power move."*
- Marina photo (existing hero image)
- All body copy, escalation lines, Roxy narrative
- Series Overview, One-Sheet (PDF), About the Creator buttons
- *"Sharp, funny, and made for women who have lived a few lives."*
- Footer links

**Only add:**
- Back nav: "← Kettering Productions" at top linking to /

---

## Page 3: Tangled Waters (/tangled-waters)

Match the visual style of the existing It'll Be Fine page exactly.

### Content:

**Hero:**
- Title: *Tangled Waters*
- Subtitle: *4-Season Scripted Mystery Dramedy | Kettering Productions LLC*
- Tagline: *What happens at sea… doesn't always come back.*

**Logline block:**
An anthology mystery dramedy set aboard cruise ships, where each season delivers a new voyage, a new ensemble, and a new mystery — with one woman at the center of chaos she didn't sign up for.

*White Lotus* meets *Only Murders in the Building* meets *The Afterparty.*

**The Format:**
Each season opens with someone missing and cuts back 72 hours to watch the mystery unfold in real time. The mystery type shifts every season — disappearance, con, double mystery, framing — so the audience never knows what they're watching until they're already hooked.

Roxy is the constant thread: the accidental investigator who notices what everyone else misses.

**The World:**
Based on the creator's actual cruise experiences across 11+ voyages and 25+ countries. A companion series to *It'll Be Fine*, set in the same universe. Same creator. Same universe. Different vessels.

**What's Ready:**
- All 4 seasons fully outlined
- Complete character bibles
- Full episode structures
- Companion series to *It'll Be Fine* — cross-IP extensions built in

**Back nav:** "← Kettering Productions" at top

---

## Page 4: WTF Just Happened (/wtf-just-happened)

Match the visual style of the existing It'll Be Fine page exactly.

### Content:

**Hero:**
- Title: *WTF Just Happened*
- Subtitle: *Four-Book Fiction Series | Kettering Productions LLC*
- Tagline: *Fiction. Loosely. Don't ask questions.*

**Description:**
A four-book fiction series following Roxy Star — tech consultant, single mother of three, and a woman who built an entire life on the principle of "say yes first, figure it out later."

Book 1 centers on the relationship at the heart of everything: two people who independently built the same life two hours apart, and what happened when they finally collided.

**The Voice:**
Conversational and unflinching. Told the way Roxy would actually tell it — with zero therapy-speak and a mic drop at the end of every chapter.

**The Series:**
The arc traces the story of *It'll Be Fine* across four volumes — functioning both as a standalone read and as a companion to the scripted universe.

**Status:**
- Book 1: Nearly complete
- Book 2: In development
- Books 3–4: Outlined

**Back nav:** "← Kettering Productions" at top

---

## Images & Visual Assets

### It'll Be Fine (/itll-be-fine)
- Hero image: existing marina/sunset photo — KEEP as-is
- All existing visual assets preserved

### Tangled Waters (/tangled-waters)
Two hero image options provided — use BOTH, stacked or as a split hero:

**Image 1: `tangled-waters-pier.jpeg`**
- Sunset pier shot, Carnival Sunshine docked at golden hour
- People walking toward the ship — the arrival, before anything goes wrong
- Warm, cinematic — use above the fold as primary hero

**Image 2: `tangled-waters-night.jpeg`**
- Night deck, Carnival Miracle — empty lounge chairs, moody blue lighting
- Atmospheric, quiet, slightly ominous — perfect for the mystery tone
- Use as secondary image lower on the page, near "The Format" section

Both images shot by the creator across 11+ actual voyages. Add photo credit: *"Shot aboard Carnival Sunshine & Carnival Miracle"*

### WTF Just Happened (/wtf-just-happened)
- Hero image: USE THE BOOK COVER — `WTF_Just_Happened_Book_Cover.png`
- Book cover (Roxy with wine glass, phone, yacht, concert scene) should be displayed prominently
- Position: centered, above the fold, similar treatment to marina photo on It'll Be Fine page
- This is a KEY visual asset — it makes the page feel real and published

### Asset Notes
- Book cover image file needs to be added to the `/public` folder of the repo
- Reference it as `/wtf-cover.png` or similar in the WTF page component

---

- Framework: Next.js with Turbopack (confirmed)
- Routing: Use Next.js App Router or Pages Router (match existing pattern)
- Reuse all existing components, fonts, styles — extend don't replace
- The existing homepage content moves to /itll-be-fine route
- New / route = new landing page
- Preserve all existing meta tags, PDF links, button functionality
- Mobile responsive — match existing breakpoints

---

## What NOT to Change
- Existing It'll Be Fine page content
- Logo / wordmark
- Typography system
- Color palette
- Any existing PDF or external links
- Footer contact info

---

---

## "From Chaos to Clarity" → "It'll Be Fine" Cleanup

The old series title "From Chaos to Clarity" must be fully retired. All references confirmed in codebase:

### 1. Route Rename
- Rename `/from-chaos-to-clarity` page/folder to `/itll-be-fine`
- Update ALL internal links from `/from-chaos-to-clarity` → `/itll-be-fine`
  - Homepage "Series Overview" button (×2)
  - Footer "Series Overview" link
  - Any other internal references

### 2. 301 Redirect (next.config.js)
Add permanent redirect so any external links, bookmarks, or pitch deck URLs still work:
```js
async redirects() {
  return [
    {
      source: '/from-chaos-to-clarity',
      destination: '/itll-be-fine',
      permanent: true,
    },
  ]
}
```

### 3. Meta Tags — Update on homepage & series page
- `og:title`: "From Chaos to Clarity | Kettering Productions" → "It'll Be Fine. | Kettering Productions"
- `og:image`: `social-from-chaos-to-clarity.png` → rename file to `social-itll-be-fine.png` and update reference
- `og:description`: Remove any "From Chaos to Clarity" references — update to match current series description

### 4. Search entire codebase
Run a global search for "chaos" and "clarity" — replace every instance with appropriate "It'll Be Fine" or "itll-be-fine" equivalent.

---

*Spec prepared for Claude Code — March 2026*
*© 2026 Kettering Productions LLC*
