# Docs content

Single source of truth for the guides at billpromax.com/docs/. Pages, sidebar, breadcrumbs,
previous/next links and the sitemap are all built from this folder; no page code changes to add a guide.

## Layout

```
content/docs/
  <section>/index.md      section: title, description, order (body = optional intro)
  <section>/<topic>.md    one guide → /docs/<section>/<topic>/
  <section>/img/          screenshots for that section's guides
```

## A guide

```markdown
---
title: Record a payment            # h1, sidebar, <title>
description: One sentence…         # lede, meta description, cards
order: 1                           # position inside the section
updated: 3 December 2026           # optional, shown under the title
shots:                             # optional, what scripts/capture-doc-screenshots.mjs captures
  - file: payments-list.png
    path: /payments                # app path
    click: ["text=Record payment"] # optional selectors clicked first
    selector: "[role=dialog]"      # optional element to capture
---

Plain-language intro.

## Steps

1. Open **Payments** in the sidebar.

![Payments page with the Record payment button](img/payments-list.png "The Payments page")
```

## Rules

- Plain words, short sentences, one task per guide. Name buttons and fields exactly as the app
  shows them, in **bold**.
- An image alone on a line becomes a figure; the "title" is the caption. Missing images are left
  out (build prints a warning), so a guide can ship before its screenshots.
- `> **Tip:**`, `> **Note:**` and `> **Important:**` blockquotes become callouts.
- Link other guides as `/docs/<section>/<topic>/`; a broken docs link fails the build.
- Law and tax: link the official source (CBIC, GST portal), describe what the app does, and say
  when to check with a CA. Never give a rate or rule the app does not apply without a source.
- When the app changes a flow, update its guide in the same release.

## Screenshots

Use a business with demo data only; screenshots are public.

```
npm run docs:shots -- --login     # once: sign in, session saved to .auth/ (gitignored)
npm run docs:shots -- --missing   # capture shots that have no image yet
npm run docs:shots -- challans    # recapture one section
```

`DOCS_APP_URL` points it at the app (default http://localhost:5174).
