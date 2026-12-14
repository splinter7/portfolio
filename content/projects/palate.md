---
title: Palate
summary: Giving AI a design memory. A personal design reference library that gives AI assistants access to curated visual inspiration through the Model Context Protocol (MCP).
order: 1
stack: [MCP, Claude, Node.js, SQLite, Playwright, OpenAI API]
year: 2026
role: Product concept, creative direction and AI-directed development
---

## Overview

I save designs I like, record what makes them interesting, and let Claude search that collection before it approaches a new interface.

Palate is an experimental tool that runs on my own machine. **The repository is private and the app isn't publicly hosted**, so this page is a walkthrough rather than something you can run.

## How it connects

<img src="/images/projects/palate-architecture.svg" width="480" height="560" alt="Architecture diagram. I save and annotate designs in the Palate web app, run by a Node server. Claude Code calls the Palate MCP server over stdio. Both use the same local library of screenshots, notes, colours, fonts and motion data.">

The web app and the MCP server share one local library, so whatever I save is there the next time Claude looks. Over MCP, Claude can list categories and tags, search, view a design, save one, edit its notes and record its motion. There is deliberately no delete tool.

My UI Pipeline has an optional Palate step: before proposing directions, it searches the library, views up to five designs and records what it took from each. At least one proposed direction has to come from elsewhere.

## A retrieval, start to finish

Claude ran this against my library. The brief: _a calm, editorial hero for an architecture studio._

Claude searched, then opened the closest matches:

```text
search_designs("editorial serif architecture calm light")
get_design  →  STILL / FORM, TYSHA, Duna
```

Each design it opened came with a screenshot, colours, fonts, measured motion and my notes. My note on how TYSHA moves:

> I like how smooth the scroll transitions feel. Content rises in with gentle fades, while the imagery shifts subtly in the opposite direction, giving the page depth without breaking its calm pace.

What Claude took from each, and how it shaped the direction:

- **<a href="https://stillform.homes/" target="_blank" rel="noopener noreferrer">STILL / FORM</a>:** a tall serif headline over a warm-light photo, with two text links. _Decision:_ let one photograph carry the screen, and use text links instead of buttons.
- **<a href="https://tyshahello.win/" target="_blank" rel="noopener noreferrer">TYSHA</a>:** small monospaced facts, and content that rises 56px over about 1.1s, staggered by 90ms. _Decision:_ add one line of project facts in mono and reuse that pacing.
- **<a href="https://duna.com/" target="_blank" rel="noopener noreferrer">Duna</a>:** centred type with a lot of air. _Decision:_ keep the open space, but skip the painted illustration, which solves a different problem.

### What it produced

Claude then built that direction as a single hero screen for Evenfall, a made-up studio. The house image is AI-generated, from a prompt based on the same brief.

<a href="/demos/architecture-hero" target="_blank" rel="noopener"><img src="/images/projects/palate-concept-hero.jpg" width="1600" height="1000" alt="Concept hero for Evenfall Architects: a centred serif headline, Homes for the last hour of light, over a house with lit windows at dusk"></a>

<a href="/demos/architecture-hero" target="_blank" rel="noopener noreferrer">Open the live concept page</a>. The content rises in with the pacing measured from TYSHA.

The references are other studios' work. Palate tells Claude to use them as inspiration only, never to copy their text, art or branding.

## Demo

A one-minute walkthrough of the app, using sample library entries.

<video src="/videos/palate-explainer-elevenlabs-fixed.mp4" poster="/images/projects/palate-video-poster.jpg" controls playsinline preload="metadata" aria-label="Palate walkthrough video"></video>

## My role

I came up with the product, set the creative direction and directed the build. Claude Code wrote the code. What I had it build:

- A visual library: save a page by URL or screenshot, crop the section I like and add notes.
- An MCP server, so Claude can search and view the collection.
- Motion capture that records a page loading, scrolling and being hovered, then stores timings and easings.
- A built-in chat assistant, which uses the OpenAI API and asks before it changes anything.
- A resources panel of component, motion and font sites.
