---
title: ATLAS Financial
summary: A multi-page wealth dashboard built with my UI pipeline to test whether one design idea could hold together beyond a single landing page.
order: 2
stack: [HTML, CSS, JavaScript]
live: https://atlasfinancial-test.vercel.app/
year: 2026
role: Designer / director
---

## Overview

ATLAS is a fictional personal-wealth product: a landing page that opens into an overview dashboard, a searchable portfolio of twenty holdings, and a goals page with a working what-if calculator.

Ronin Zero asked whether my UI pipeline could design one distinctive page. ATLAS asks the harder question: can it carry the same idea through several pages, each with a different job, without the design starting to drift?

## The challenge

Finance dashboards have two easy failure modes. They either turn into a dense trading terminal, or they flatten into the same grey cards every generated dashboard seems to arrive with.

ATLAS also had to feel like one product across very different screens. The landing page sells calm. The overview summarises. The portfolio page has to handle search, filters, sorting, and a detail view for every holding. The goals page has to make a trade-off — save more, arrive sooner — feel like a number instead of a guess.

And underneath the design, the numbers had to agree. A beautiful dashboard whose totals change from page to page is not a product. It is a picture of one.

## Approach

The idea the pipeline had to hold onto was written down first, in a design file every later screen had to read: a dark navy room with one warm light. Champagne gold is the only accent. Green and red mean performance and nothing else. Numbers are tabular everywhere, so columns of money line up.

The landing page and the dashboard speak in two registers of that same language. The landing page is editorial — large serif headlines, generous space, hairline rules. The app is more disciplined — tighter panels, small mono labels, numbers as the heroes. Same palette, same labels, same chart look, so entering ATLAS feels like opening the statement the first page promised, rather than landing in a different tool.

## Design decisions

**One statement, not four tools.** Every page answers part of the same question: what do I own, how is it doing, and is it enough? The overview leads with the total, the return, and the allocation. The portfolio page breaks that total into holdings. The goals page turns it into dates. The headings change; the statement underneath does not.

**The numbers reconcile.** The sample portfolio totals $1,233,155 on the landing page, the overview, and the portfolio page. The five allocation slices add up to that total, the two goals add up to it as well, and the $4,200 retirement contribution plus $1,500 emergency-fund contribution match the $5,700 saved each month on the goals page. That consistency is the part of the test I cared about most.

**Interactions do real work.** Search, asset-class filters, and sorting recompute the holdings summary as you use them, and the filter chips and allocation donut stay in sync. Opening a holding shows its price history, cost basis, return, and weight. On the goals page, moving a contribution slider updates the projected date, the chart, and the year-by-year table together. Nothing is a screenshot pretending to be a product.

**Calm over terminal.** Green and red are reserved strictly for gains and losses, always with a plus or minus sign beside them. Gold means "you can act on this." Charts are quiet — dashed gridlines, minimal axes — and each one has a text equivalent for assistive technology.

## Outcome

The design idea survived the extra pages. The landing page, dashboards, tables, drawer, and calculator all read as one product, and the sample data holds together wherever you check it.

It is not perfectly consistent, and that is useful too. The "Try the calculator" links land at the top of the goals page instead of at the calculator, and the allocation donut opens on a different default depending on the page. Small things, but exactly the kind of drift a multi-page test is meant to catch — and a reminder that the pipeline still benefits from a human audit at the end.

Ronin Zero showed the pipeline could find a look. ATLAS showed it could keep one.
