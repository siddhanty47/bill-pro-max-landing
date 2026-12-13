# BillProMax Landing Page

Static marketing/landing page. No API calls and no backend connection. The one link to the app is
**Google One Tap** (`components/GoogleOneTap/`): it hands a Google ID token to the app's `/auth/one-tap`
page (token in the URL fragment, raw nonce in the `bpm_onetap_nonce` cookie on `.billpromax.com`).
Keep the cookie name in step with the frontend's `OneTapPage.tsx`.

## Tech

- Next.js 15 with App Router, static export (`next build` produces `out/`)
- TypeScript, CSS modules. No animation or scroll library: CSS transitions/keyframes + small helpers in `lib/motion.ts`
- Fonts self-hosted with `next/font/local` (`src/app/fonts/*.woff2`, Latin subset from Google Fonts, OFL; never `next/font/google`, which broke Vercel builds when Google served font URLs without an extension): Archivo 800 (headlines only), Inter (text), JetBrains Mono (numbers only, not preloaded), Caveat (handwritten challan in the scan mock, not preloaded)

## Structure

```
src/
├── app/
│   ├── layout.tsx            # Fonts, metadata, JSON-LD
│   ├── page.tsx              # Navbar → Hero → Features → AlsoIncluded → Footer
│   ├── privacy/, terms/      # Legal pages (LegalPage shell); review with owner before changing meaning
│   ├── docs/                 # /docs/, /docs/[section]/, /docs/[section]/[topic]/ — built from content/docs
│   ├── sitemap.ts            # Every public URL (docs URLs come from content/docs)
│   ├── llms.txt/route.ts     # /llms.txt for AI assistants: product summary + guide list from content/docs
│   └── globals.css           # Tokens (dark + light band) + .btn, .btnGhost, .mono, .visuallyHidden
├── lib/
│   ├── motion.ts             # countUp, formatNumber/formatINR, typeText, reduced-motion helpers
│   ├── useReveal.ts          # One-time reveal on scroll-in (see Motion)
│   ├── docs/                 # content.ts (reads content/docs), markdown.ts (figures, callouts, link check)
│   ├── structuredData.ts     # schema.org JSON-LD (Organization, WebSite, SoftwareApplication) used by layout.tsx
│   └── site.ts               # APP_URL, SIGNUP_URL (/register), LOGIN_URL, CONTACT_EMAIL
└── components/
    ├── Navbar/               # Sticky; frosted dark, switches to light over [data-nav-theme="light"] sections
    ├── Hero/                 # Copy left, tilted HeroDashboard right; blurred papers drift behind
    ├── Features/             # Light band, 4 alternating rows; mocks/*.tsx are the app-screen mockups
    ├── AlsoIncluded/         # Crawlable list of smaller features (keeps SEO text coverage)
    ├── LegalPage/            # Light reading layout: Navbar + article + Footer
    ├── Docs/                 # DocsShell: sidebar, breadcrumbs, "On this page"; guide body styles
    ├── DeviceMorph/          # Pinned scroll: phone rises, turns, becomes a desktop (timeline.ts → CSS vars)
    ├── Footer/               # Links; `showcase` (home only) adds DeviceMorph + closing CTA
    └── shared/BrandMark.tsx  # Coin-stack logo mark (`animate`: coins stack once, navbar only)
```

## Design Rules

- Calm and static: content is still; motion is either a one-time reveal on scroll-in or barely visible background drift. The only pinned, scroll-scrubbed section is the home footer's DeviceMorph (owner's choice; guides and legal pages get the plain links footer); don't add others.
- Colours match the app (black base, `#00cc88` accent; light band uses `--light-*` tokens, green text on light is `--light-accent-text`). **No terminal styling**: no monospace body text, `[BRACKET]` buttons, `_` cursors, `//` labels or fake shell windows. Monospace is for numbers, amounts and document numbers only.
- Avoid generic AI-landing tropes (pill "New" badges, gradient shimmer text, emoji icons, icon-card grids). One soft accent glow behind the hero is allowed; no other glow blobs. Visuals come from the trade: paper challans, realistic app screens, real photos.
- App mockups are `role="img"` with an `aria-label`; text inside them is not headings.

## Motion

- `useReveal(ref, …)`: the server renders the **finished** state (crawlable, works without JS). On mount the client adds the `armed` class and resets `[data-to]` numbers to 0; when visible it adds `play`, counts numbers up once and runs `onPlay`. Reduced motion skips all of it.
- Put transitions on the `.armed.play` state only, so arming is instant and never visible.
- Staggered steps use `data-step="n"` → `--n`; delay is `calc(var(--base) + var(--n) * var(--gap))`.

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

No inline `style={}` in JSX. Use CSS modules or `globals.css`. Data-driven values (bar heights, widths, positions) are fixed classes (`.b1–.b12`, `.s1–.s5`, `.p1–.p8`) or CSS custom properties (DeviceMorph sets its geometry with `style.setProperty` from `timeline.ts`).

## Regression Risks

Minimal — this is an isolated static site. Only risks:
- If the **app URL** changes (e.g., `app.billpromax.com`), update any CTA links pointing to the main app
- If **branding** changes (name, logo), update Navbar, Hero, Footer, and metadata in `layout.tsx`
