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

- `/`: the home page, told in its own copy (`src/pages/index.astro`;
  it was `/4` while under review, December 2026). The hero: "Curiosity
  flips the frame." on one line bottom left (centered on phones, under
  the logo), with "First episode coming soon" and the brand dot under
  it at M, muted, the logo bottom right, the photo settling from a
  touch of zoom on load; it scrolls like any page, only "flips" turning
  over. Then two lines at H2 on one held stage, each lighting part by
  part (a part appears once the one before is lit, then lights word by
  word with the scroll), with a stretch of scroll after each part where
  nothing changes, so every stop reads as a stop, and a light haptic
  tick as each part finishes (Android only; iOS has no web vibration).
  The two lines' held headings sit at
  the left, centered on the screen's height, and never scroll up
  (Ryan, December 2026): nothing shows while a stage scrolls into
  place; each heading fades in where it rests once its stage has
  locked, and fades out before its stage lets go. The first, on the
  dark: "We know what people do,", "what they've won,", "and what
  they're supposed to sell next."; then it fades out while the page
  turns light. The second fades in already in place, on
  paper: "This show is about everything else:", "the detours,", "the
  half-formed ideas,", "the quiet obsessions." (in ink: the Mustard
  tried on its last three parts was removed); it holds, then fades
  out. "This is a podcast built around
  what rarely makes the final edit." (the heading that replaced "The
  best stories never make the bio.") (Ryan, December 2026): the heading,
  at H3 in full ink with no word reveal (one sentence on two lines,
  21ch), the stepped list (its headings at H5) and the photo scroll up
  together like any section, the whole of it fading in once it is well
  on the screen (`data-in`), then the whole section pins with its
  middle on the screen's (`--stick`, from the script) and the steps run
  while it holds, on paper; the list
  keeps the height of its tallest state, so nothing moves as its lines
  open. On phones each photo sits on top of its item and the list
  simply scrolls. It fades out as
  the next section comes up, before the page turns dark into "It's smart,
  warm and a little offbeat." (H2), fading in where it holds, centered
  on the screen's height (Ryan, December 2026): its three
  parts ("It's
  smart,", "warm", "and a little offbeat.") appear and light in turn,
  then its note, then the traits arrive one by one, and the whole
  section fades out before it scrolls away. On phones the
  heading holds in the middle of the screen (`--feel-mid`) while it and its note arrive, then lets
  go; the traits arrive as they come up the screen. The close: the beach
  comes up behind the dark ground on a long linear fade, masked by a
  radial fade with a linear fade over its top, so it melts into the dark
  at every edge and its top edge never shows, then "Everyone
  has an unexpected detail. What's yours?" (H1) starts lighting word by word once it is
  well up the screen, finishing as it locks; once it locks in the middle the button fades in, then
  the footer fades in where it stands at the foot of the screen (it
  doesn't slide up).
  The footer, on phones: the logo with the Instagram icon at its right,
  level with its foot, then the credit and where to listen close under
  them (every page).
- `/1` and `/2`: the home page after the client's notes (December 2026),
  both drawn by `HomeNext.astro`, kept for review (noindex). `/1` has a
  dark hero with no photo; `/2` a white hero (the page stays light until
  how it feels). Both: no headline and no nav logo; the line row higher
  and heavier (1.6px), rising, then one line tipping over, then the i's
  dot dropping into its seat (`<Logo drop />` draws the dot as its own
  piece); the logo larger bottom right. Then the statement ("We know
  the surface story: the titles, the wins, the talking points." / "This
  show is about everything else: ..."), which scrolls like any section
  (no hold, not split into parts; Ryan, December 2026), its words
  lighting in reading order as it comes up the screen; on `/1` the page
  turns light in the room under it, once it has scrolled off; the stories
  with `story-onset.webp` in place of the couch photo, the photo on the
  left (its column just its width) and the copy on the right a short gap
  from it, the list's headings at H4 (Ryan,
  December 2026), fading out as how it feels comes up; how it feels with
  the heading and the traits' titles only (`<Feel short />`), scrolling
  like any section like the statement (no hold, no parts): the heading
  lights word by word in reading order once the page has turned dark,
  and the traits arrive as they come up the screen; the close
  ("Everyone has a story. What's yours?") over the road at dusk, its footer logo larger and on the right. They
  replaced the earlier home page (round one, `HomePage.astro`) at `/2`,
  which was removed (Ryan, December 2026).
  `/1` (the one the client prefers) also shows two ideas for the stories,
  for review until one is picked (`storyIdeas`): Idea A first, the
  stories as rows that simply scroll (photo left, title and line right,
  each photo settling from a touch of zoom as it comes up), then Idea B,
  the stepped list with clickable titles (`<StepList buttons />`, using
  `window.lenis` to scroll), a rule beside the list that fills as the
  steps run, and a shorter hold. `/2` keeps the stepped list as it was.
  Every stepped list keeps the height of its tallest state
  (`StepList.astro` sets it), so nothing around it moves as lines open.
- `/contact`: the contact form (a prototype until a form service is chosen).
- `/episodes`: the episode list (placeholders), hidden from the nav until
  there are episodes, and `noindex`.
- `/evolution`: Brand evolution, a front-facing brand story told on the
  scroll (type, alignment, shapes, then the logo). It opens dark
  with the title, a drawn rule and the idea lighting up word by word; the
  type, alignment and shapes chapters all use the home page's
  stepped list (`StepList.astro`),
  and its row of lines arrives upright and falls on one more step of
  scroll. Order: type (each face on one line, centered), alignment (one
  line, centered stack, stagger reversed, stagger right, where the bare
  artwork lands with its dot still in ink), shapes, then "The final" (the hero's line row rising with one line falling, over the
  artwork as its dot warms), then the home page's close (`Close.astro`).
  The color chapter was removed (Ryan, December 2026).
  The chapter lists are names only, set close together at L. It never links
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
  Shared styles are in `src/styles/site.css`, imported by
  `Layout.astro` so it always loads before a page's own styles (in a
  production build, a page's import alone can put it last, and its
  `.site .wrap` padding then overrides the page's spacing).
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
  footer. The nav has no background on the public site, anywhere on the page:
  no wash and no blur (Ryan, December 2026), so the home hero's photo
  runs up behind the logo; over any section marked `data-tone="dark"` it
  takes light ink by itself (`Nav.astro`). The home hero does not pin:
  holding it through the flip was tried and dropped (too much sticking
  and changing at once). It slides up out of view as the page scrolls down
  and back in as soon as it scrolls up, on every page. In the nav, the footer and the home hero it is drawn `bare`,
  without the falling line (the client, December 2026: the sticks belong
  to the brand, not the logo there); the full artwork stays on the
  concept page (the evolution page now ends on the home page's close,
  `Close.astro`, Ryan, December 2026). The favicon is the artwork's i; `og.png` is rendered from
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
- The home page, condensed and reordered in December 2026. In order: the
  hero, dark, after the concept page's opening (the line row, then the
  headline bottom left and the bare logo large on the right, over the
  road at dusk far behind, as the beach is behind the close); "A podcast
  built around..." on paper; "The best stories never make the bio." on a
  floating dark panel that opens to full width, with a held stage (after
  empathy.com: a list of four short headings, the current one lit and open
  to its line, the rest dimmed, and four photos of Marcy on the right,
  changing together; no stepper), behind which the page turns dark and
  stays dark (Ryan: no flip back to paper before the footer); then how the
  show feels, in light ink on that dark ground ("Smart. Warm. A little
  offbeat." smaller on the left, the four traits as a ruled list on the
  right; as it arrives the heading lines and note rise in, then the rules
  draw left to right one after another, each trait settling in behind its
  rule); and the dark close, with the
  beach shoot far behind it: "Everyone has an unexpected detail. What's
  yours?" centered at H1, its words lighting up with the scroll (after
  empathy.com's closing line; color only), then one button, "Follow us on
  Instagram". The sign-up form and the "Share yours" note were removed
  from the home page (Ryan, December 2026). On phones the story's photo runs full
  width at 4:3 with the list full width under it, on the same gutter as
  the sections below, and the close fills the screen. Photos are in `public/photos/`, from the
  client's December 2026 set. Use the photos as grounds and moments, not
  as galleries. The handoff and episode list were removed. Scroll-linked
  effects never pin the page in a way that feels like the scroll stopped.
- The footer: the bare logo, then "Designed by Ryan Sheridan Studio"
  (linking to https://ryansheridan.studio/start-a-project) where the
  tagline used to be, where to listen, and an Instagram icon, all in the same muted ink. The hero carries "Episode 1 coming soon" with the brand dot under its short line.
- Product facts, audience and voice live in `PRODUCT.md`.
- The home page opens dark and turns light, then back to dark behind the
  host panel. Since December 2026 (shipped): the hero holds
  still on its own dark ground (`on-dark`), its photo melting into the
  dark, and only "flips" turns over in the first 40% of a screen of
  scroll.
- Listener-facing pages leave out the conversation rhythm (the five beats),
  which stays internal, and the old mission line.
