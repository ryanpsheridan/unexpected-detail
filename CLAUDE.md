## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Staging and production

Same setup as the portfolio:

- `main` is production. Vercel builds it to the production domain.
- `staging` is a long-lived branch that Vercel builds as a preview and serves
  at `staging.<domain>` once the domain is connected. Push work there to check
  it live without touching production, then merge `staging` into `main` to ship.
- Work happens on feature branches (Claude sessions use `claude/...`). Those
  merge into `staging` first, never straight into `main`.
- Never push to `main` without Ryan saying to ship it.

Every non-production Vercel deployment (staging and branch previews) is
`noindex` and serves `Disallow: /` from `/robots.txt`, driven by `VERCEL_ENV`
in `src/data/environment.ts`.

## Private until launch

The whole site is private until the podcast launches: `SITE_PRIVATE` in
`src/data/environment.ts` keeps every page `noindex` and `/robots.txt` closed
on production too, and `vercel.json` sends `X-Robots-Tag: noindex` on every
path.

### Going public

Only when Ryan says the site goes public:

1. Set `SITE_PRIVATE` to `false`.
2. Narrow the `X-Robots-Tag` header in `vercel.json` to the review pages
   (`/concept`, `/round-1`, `/round-2`), which stay private for good. They
   also pass `noindex` to the layout, so they stay out of search either way.
3. Add a sitemap that lists only the public pages.

## Pages

- `/`: the podcast's home page (round one of the site design).
- `/contact`: the contact form (a prototype until a form service is chosen).
- `/episodes`: the episode list (placeholders), hidden from the nav until
  there are episodes, and `noindex`.
- `/evolution`: Brand evolution, a front-facing brand story told on the
  scroll (type, shapes, the detail, color, then the logo). It never links
  to the working rounds.
- `/concept`: the final brand identity.
- `/round-2`: round 06, the identity presentation with its live editor.
- `/round-1`: rounds 01 to 05 of the identity exploration.

The nav (`src/components/Nav.astro`) links Home, Contact, Concept and Brand
evolution. The rounds are linked only from the foot of the concept page. The footer carries a small "Designed by Ryan Sheridan Studio"
credit linking to https://ryansheridan.studio/start-a-project.

## Design direction for the site

From Ryan, and the November 2026 review with Marcy:

- Super minimal, in the concept page's system, not the look of the deck and
  one-pager PDFs. Paper, ink, hairlines, small section labels, one idea per
  spread, and a lot of white space. The page tells the story in order.
  Shared styles are in `src/styles/site.css`.
- Gloock is for the logo, and for numbering and stats. Everything else is Geist.
- No gold text, on any ground: it isn't accessible. Yellow is for the dot of
  the i and small graphics only: Butter (`#E8CB6A`) on dark grounds, Mustard
  (`#B8890F`, 3:1 on paper) on light ones. If an accent color is ever needed
  for text on light, Honey (`#7D6118`, 5.5:1 on paper) is the darker secondary.
- The primary logo is the staggered two-line wordmark with the falling line
  set in the open space beside "detail". It is final artwork: the supplied
  SVGs are in `public/brand/` (dark = ink for light grounds, light = white
  for dark grounds, "color" adds the yellow dot). On the site it is drawn
  by `<Logo />`, generated from `logo-dark-color.svg` by
  `scripts/logo-from-svg.cjs` with the geometry copied verbatim; never
  rebuild it from text or bars, or edit its paths. Colors come from
  `--logo-fg` and `--logo-dot`, set per ground in `site.css` to the assets'
  own colors. It sits top left in the nav (180px wide, one size, no shrink on scroll) and leads the
  footer. The nav is frosted on the public site (a mostly opaque wash of the
  ground, 90%, with a blur behind it), and clear at the top of the
  page, the wash and blur coming in over 160px of scroll so nothing
  snaps; on the home page it holds clear over the hero photo until the
  headline is about to pass under it (`data-nav-clear="#hero-h"`), and
  is full by the time it does, so the logo never sits on the type; over any section marked
  `data-tone="dark"` it switches to the dark wash and light ink by itself
  (`Nav.astro`). In the nav, the footer and the home hero it is drawn `bare`,
  without the falling line (the client, December 2026: the sticks belong
  to the brand, not the logo there); the full artwork stays on the
  evolution page's finale and the concept page. The favicon is the artwork's i; `og.png` is rendered from
  `logo-light-color.svg`. (`<Wordmark lines />` remains only on the
  concept and round pages, which show the construction.)
- Motion: one system on the duration and easing tokens (see the note in
  `site.css`). The falling line's fall is the only signature move; no
  blur-ins, bounces or overshoot, and every page works with reduced motion.
- No eyebrow labels or section numbers above headings. Numbers appear only
  where they carry information, like episode numbers.
- Type scale (in `src/styles/site.css`): Display, H1 to H6, L, M (the base,
  16px) and S. Use the `.t-*` classes; don't invent one-off sizes.
- The site's dark surface is `#241F1C`: the brand charcoal, a touch darker
  and warmer. The home page opens dark, flips light at "Curiosity flips the
  frame", and turns dark again behind the host panel for the rest of the page.
- The home page, condensed and reordered in December 2026, then refined
  in two design passes the same month. In order: the hero, dark, after
  the concept page's opening (the line row; the headline at Display,
  "Curiosity flips" on one line and "the frame." under it, so the flip
  is the focal point; then the line about the show on the left and the
  bare logo large on the right; the road at dusk far behind); "A podcast
  built around..." and "Smart. Warm. A little offbeat." with the four
  traits, on paper, as two spreads in the same form that play once as
  they come into view (words, rule, then what sits under it), with
  nothing pinned; "The best stories never make the bio." on a floating
  dark panel that opens to full width, as one editorial spread: Marcy's
  car portrait bleeding off the panel's left edge, and one reading
  column on the right with the heading, the story in four paragraphs at
  one size, and three small frames from the sets; behind it the page
  turns dark and stays dark (Ryan: no flip back to paper before the
  footer); the handoff in the same panel (the copy approved for the
  first home page: one hairline, three stops, the i's dot carrying the
  question along it with the scroll); and the end: the opening's line
  row once more, still, standing on the launch line (first episode
  December 2026, Apple Podcasts, Spotify, YouTube), then the footer,
  which leaves out its own listen line on home. The signup form and the
  beach close were removed (Ryan, December 2026); don't add another
  signup section. While the page flips, the ground moves with the scroll
  but the ink crosses over quickly in the middle, so text never goes
  grey on grey. Photos are in `public/photos/`, from the client's
  December 2026 set. Use the photos as grounds and moments, not as
  galleries. The episode list stays off the home page until there are
  episodes. No pinned stages on the home page.
- The footer: the bare logo, then "Designed by Ryan Sheridan Studio"
  (linking to https://ryansheridan.studio/start-a-project) where the
  tagline used to be, where to listen, and the handle.
- Product facts, audience and voice live in `PRODUCT.md`.
- The home page opens dark and flips to light as the visitor scrolls into
  "Curiosity flips the frame", as one continuous change, and back to dark
  behind the host panel.
- Listener-facing pages leave out the conversation rhythm (the five beats),
  which stays internal, and the old mission line.
