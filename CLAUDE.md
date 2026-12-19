## Shared Context With Codex and ChatGPT

@AGENTS.md

`AGENTS.md` (imported above) is the short shared map that Codex and ChatGPT also read, and it says how to work with them. This file stays the detailed rulebook. Read `PROJECT_STATUS.md` before a substantial task and update it when the work lands. For anything involving Codex or ChatGPT, follow "Working with Codex and ChatGPT" in `AGENTS.md`: in a cloud session that means a pull request with `@codex review` or a paste-ready prompt for ChatGPT, never installing the Codex CLI or asking for an OpenAI key.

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

- `/`: the home page (since December 2026, after the client's notes),
  drawn by `HomeNext.astro` with the dark hero; `/2` is the same page with
  a white hero (the page stays light until how it feels), kept for
  reference (noindex). The earlier home pages (the "Curiosity flips the
  frame." page and round one, `HomePage.astro`) were removed; they are in
  the git history. In order:
  - The hero: no headline and no nav logo. The line row, high and a touch
    heavier (1.6px), rises, one line tips over, the logo fades in large
    bottom right, then the i's dot drops into its seat (`<Logo drop />`
    draws the dot as its own piece). "First episode coming soon" with the
    brand dot bottom left.
  - The statement ("We know the surface story: the titles, the wins, the
    talking points." / "This show is about everything else: the detours,
    the half-formed ideas, the quiet obsessions."), scrolling like any
    section (no hold, not split into parts), its words lighting in
    reading order as it comes up; it fades away before the page turns
    light, so its words never turn dark (Ryan and the client, December
    2026).
  - "This is a podcast built around what rarely makes the final edit." on
    paper: the photo on the left (its column just its width), the stepped
    list on the right with its headings at H4; the section pins while the
    four stories step (a short hold). The titles are buttons that scroll
    to their story (`<StepList buttons />`, through `window.lenis`), a
    rule beside the list fills as the steps run, and every title passed
    stays in full ink with it. The first story's photo is
    `story-onset.webp`. It fades out as how it feels comes up.
  - "It's smart, warm and a little offbeat." (`<Feel short />`: no note,
    the traits' titles only, at H4): the heading lights word by word as
    the section rises, finishing as it locks; it holds while the traits
    arrive in place one by one, then scrolls away. On phones there is no
    hold and the traits arrive as they come up.
  - The close over the road at dusk, coming up sooner: "Everyone has a
    story. What's yours?" lights word by word, then the button, then the
    footer, whose logo is larger and on the right.
  - The statement, how it feels and the close each fade in from nothing
    as they come up the screen (the story has its own fade in). No
    fades over the screen's edges (tried and dropped, December 2026).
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
- (An earlier state of the home page; the current one is under Pages.)
  The home page, condensed and reordered in December 2026. In order: the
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
- (An earlier state of the home page; the current one is under Pages.)
  The home page opens dark and turns light, then back to dark behind the
  host panel. Since December 2026 (shipped): the hero holds
  still on its own dark ground (`on-dark`), its photo melting into the
  dark, and only "flips" turns over in the first 40% of a screen of
  scroll.
- Listener-facing pages leave out the conversation rhythm (the five beats),
  which stays internal, and the old mission line.
