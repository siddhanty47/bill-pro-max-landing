# BillProMax Landing Page

Static marketing/landing page. No API calls and no backend connection. The one link to the app is
**Google One Tap** (`components/GoogleOneTap/`): it hands a Google ID token to the app's `/auth/one-tap`
page (token in the URL fragment, raw nonce in the `bpm_onetap_nonce` cookie on `.billpromax.com`).
Keep the cookie name in step with the frontend's `OneTapPage.tsx`.

## Tech

- Next.js 15 with App Router, static export (`next build` produces `out/`)
- TypeScript, CSS modules. No animation or scroll library: CSS transitions/keyframes + small helpers in `lib/motion.ts`
- Fonts self-hosted with `next/font/local` (`src/app/fonts/*.woff2`, subset from Google Fonts, OFL; never `next/font/google`, which broke Vercel builds when Google served font URLs without an extension): DM Serif Display 400 (headlines only), Figtree (everything else). The Figtree subset includes `₹`; keep it when re-subsetting

## Structure

```
src/
├── app/
│   ├── layout.tsx            # Fonts, metadata, JSON-LD
│   ├── page.tsx              # Navbar → Hero → Features → AlsoIncluded → DeviceMorph → Faq → Contact → Closing → Footer
│   ├── privacy/, terms/, security/  # Legal pages (LegalPage shell); review with owner before changing meaning
│   ├── docs/                 # /docs/, /docs/[section]/, /docs/[section]/[topic]/ — built from content/docs
│   ├── sitemap.ts            # Every public URL (docs URLs come from content/docs)
│   ├── llms.txt/route.ts     # /llms.txt for AI assistants: product summary + guide list from content/docs
│   └── globals.css           # Tokens + .btn, .btnSun, .btnGhost, .heading, .word
├── lib/
│   ├── motion.ts             # Reduced-motion helpers
│   ├── docs/                 # content.ts (reads content/docs), markdown.ts (figures, callouts, link check)
│   ├── structuredData.ts     # schema.org JSON-LD (Organization, WebSite, SoftwareApplication) used by layout.tsx
│   └── site.ts               # APP_URL, SIGNUP_URL (/register), LOGIN_URL, contact details (email, phone, WhatsApp link, city), PRIVACY_EMAIL, OWNER_NAME
└── components/
    ├── Navbar/               # Floating frosted-glass header, sticky
    ├── Hero/                 # Copy left, deep green panel with the app right
    ├── AppScreens/           # The one drawing of the app dashboard (desktop + phone); hero, tour and DeviceMorph share it
    ├── Features/             # Feature tour: pills that play (FeatureTour), words in data.ts, FeaturePicture drawings
    ├── AlsoIncluded/         # Smaller features
    ├── DeviceMorph/          # Pinned scroll: phone rises, turns, becomes a desktop (timeline.ts → CSS vars)
    ├── Faq/                  # Plain <details>; answers must match the app, terms and privacy policy
    ├── Contact/              # Chat on WhatsApp, phone, email, city
    ├── Closing/              # Last call to action
    ├── LegalPage/            # Reading layout: Navbar + article + Footer
    ├── Docs/                 # DocsShell: sidebar, breadcrumbs, "On this page"; guide body styles
    ├── Footer/               # Links, the same on every page
    ├── shared/Icon.tsx       # Line icons
    └── shared/BrandMark.tsx  # Coin-stack logo mark (`animate`: coins stack once, navbar only)
```

## Design Rules

- **Simple words.** Readers may not be fluent in English or used to software: short sentences, everyday words, one idea each. "Know who has to pay you", not "Receivables visibility". Say what it does, not how clever it is.
- One light theme for every page: white, deep green (`--deep`, `--brand`) and sunny yellow (`--sun`, always with `--sun-ink` text). Yellow marks one thing at a time (a tick, the current pill, the button on a green panel). Tokens only, from `globals.css`.
- Large rounded panels, pill buttons, serif headlines with one coloured phrase (`.heading` + `.word`). No emoji icons, gradient text or fake shell windows.
- App drawings are one `role="img"` with an `aria-label`, or `aria-hidden` when the text beside them says the same. When the app's dashboard changes, change `AppScreens`.
- Tap targets at least 48px tall; body text 17px or larger.

## Motion

- Two moving parts: the feature tour and DeviceMorph (the only pinned, scroll-scrubbed section; owner's choice, don't add others).
- **All feature and FAQ text is in the static HTML**; hidden panels are hidden with CSS only. Never load text on click: search engines would miss it.
- The tour's progress fill is a CSS animation whose end shows the next feature. It waits off screen, on hover and on keyboard focus, stops when someone picks a tab or presses pause, and never starts under reduced motion.

## Docs (guides)

- **`content/docs/` is the single source of truth** for guides: markdown + frontmatter, screenshots in
  each section's `img/`. Authoring rules: `content/docs/README.md`. Adding a guide needs no code change.
- `scripts/sync-doc-media.mjs` (pre-dev/pre-build) copies images to `public/docs-media/` (gitignored).
- Screenshots: `npm run docs:shots` (Playwright, from each guide's `shots` frontmatter) against a
  demo business only; screenshots are public.
- A broken `/docs/` link fails the build; a missing screenshot is left out with a warning.

## Environment (build time)

- `NEXT_PUBLIC_GOOGLE_CLIENT_ID`: Google OAuth client from Supabase's Google provider. Unset = no One Tap.
  The client's **Authorized JavaScript origins** must include `https://billpromax.com` (and `http://localhost:3000` for dev).
- `NEXT_PUBLIC_APP_URL`: optional, defaults to `https://app.billpromax.com` (set `http://localhost:5174` locally).

## URLs

- `trailingSlash: true`: pages export as `out/<page>/index.html`. Link internal pages with a trailing slash (`/privacy/`) and home sections as `/#features` so links work from every page.
- Share image: `public/og-image.png` (1200×630), referenced in `layout.tsx` metadata.

## AI and search discoverability

- `public/robots.txt` allows everyone and names the AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…) on purpose. Cloudflare's "Block AI bots" / managed robots.txt must stay off or it overrides this.
- When product features change, update the "What it does" list in `llms.txt/route.ts` and `featureList` in `lib/structuredData.ts`. Only claim what the site shows.

## Styling

No inline `style={}` in JSX. Use CSS modules or `globals.css`. Data-driven values (bar heights, chart lines) are SVG attributes, or CSS custom properties (DeviceMorph sets its geometry with `style.setProperty` from `timeline.ts`).

## Regression Risks

Minimal — this is an isolated static site. Only risks:
- If the **app URL** changes (e.g., `app.billpromax.com`), update any CTA links pointing to the main app
- If **branding** changes (name, logo), update Navbar, Hero, Footer, and metadata in `layout.tsx`
