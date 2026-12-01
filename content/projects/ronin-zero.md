---
title: Ronin Zero
summary: A cinematic, single-page landing site for a fictional indie dark-fantasy game — an early test of whether my UI Pipeline could output good design and layout on a single page.
order: 1
stack: [HTML, CSS, JavaScript]
source: https://github.com/splinter7/ronin-zero
live: https://ronin-zero-xi.vercel.app/
year: 2026
role: Designer / director
---

## Overview

Ronin Zero is a landing site for a fictional indie dark-fantasy game — "One blade. One city. No masters left to serve." — coming 2027 to PC and console. Single-player action / stealth, set in the rain-soaked neon city Kurogane.

It was also an early test of UI Pipeline, my five-phase kit for building interfaces with agents: design strategy, then build, polish, audit, and browser test, with the design written down first in `DESIGN.md` and reused after that. The question for this first pass was simple — could it output good design and layout on a single page? I deliberately didn't test design consistency across pages yet. That comes later.

I set the brief, directed the five-phase build, and refined the output. Agents did the implementation.

## The challenge

A game landing page has about a minute to earn a wishlist. The brief, in order: mood in the first viewport, Watch trailer as the primary action, three features plus screenshots, then community channels. Mostly phone, many desktop at night, from 360px to 2560px, keyboard and touch.

The pipeline question sat underneath it: the system had to prove it could make a specific, opinionated page — not a plausible generic one.

## Approach

Design first, then build. `PRODUCT.md` fixed the audience, purpose, and constraints; `DESIGN.md` fixed the visual language before any code existed. Then the page was built, polished, audited, and tested in a real browser, in that order.

The build is static and vanilla — `index.html`, `styles.css`, `main.js`, no framework, no build step, self-hosted fonts, strict same-origin policy. Deploy is a copy to Vercel, not a build.

## Design decisions

**OLED dark, like a film poster.** The key art sets everything: void canvas, bone text, a blood-red accent, and nothing grey. The signature is a thin red slash echoing the blade — about one per viewport, marking the active state, section starts, and the primary CTA. Red is an accent, not a theme; if a section feels red, remove some of it.

**Type and layout do the talking.** Barlow Condensed 800 for display type, Barlow for body, JetBrains Mono for labels — the "HUD voice." Asymmetric 12-column layout, square corners, 1px hairlines, and a 10px clipped corner — the "blade edge" — as the only decorative geometry. No drop shadows, no glassmorphism, no purple gradients.

**Rejecting the generic direction.** The pipeline's first generated direction was Inter, an indigo / purple palette, rounded cards, and GSAP stagger — plausible, and wrong for this game. I held to the design doc instead: OLED dark, sampled from the key art, film-poster layout. The system produced a generic answer; the judgment was choosing the specific one.

**Honest about the trailer.** The trailer is placeholder footage and the modal says so — "Placeholder footage. Full trailer arrives with reveal." — rather than faking a trailer.

**Access built in, not bolted on.** Documented contrast ratios, a skip link, visible focus, 44px touch targets, and reduced-motion / Save-Data handling: the hero video starts paused on its poster under reduced motion and never loads under Save-Data.

## Outcome

Verified live: the hero, story, three features, gallery, and footer all render, with no broken images. The trailer modal and the gallery lightbox — five stills, prev / next, arrow keys, a "N of 5" counter — both open and close cleanly.

What it doesn't prove yet: it's a fictional product, so there are no conversion metrics, and cross-page consistency is still untested — that was out of scope for this pass. The trailer is placeholder by design, there's no wishlist CTA in the built page yet, and the polish / audit / test evidence lives in the code and design doc rather than as separate reports. Those are the next fixes, not things to hide.
