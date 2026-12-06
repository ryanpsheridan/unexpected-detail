// Builds src/components/Logo.astro from the supplied color SVG. Geometry is
// Usage: node scripts/logo-from-svg.cjs public/brand/logo-dark-color.svg src/components/Logo.astro
// copied verbatim; only fill/stop colors are swapped for CSS-driven ones.
const fs = require('fs');
const [,, src, out] = process.argv;
const svg = fs.readFileSync(src, 'utf8');
const body = svg.slice(svg.indexOf('>') + 1, svg.indexOf('<defs>')).trim()
  .replace(/ fill="#141414"/g, '')
  .replace(/fill="url\(#paint0_linear_40000323_300\)"/, 'fill={`url(#${gid})`}');
const grad = svg.match(/<linearGradient id="[^"]+"([^>]*)>/)[1];
// The i (the one path filled by the gradient): its outline, and where the
// gradient's dot color stops, so `drop` can draw the dot as its own piece.
const iD = body.match(/<path d="([^"]+)" fill=\{`url/)[1];
const g = Object.fromEntries([...grad.matchAll(/(\w+)="([^"]+)"/g)].map((m) => [m[1], parseFloat(m[2])]));
const stop = svg.match(/<stop offset="([\d.]+)" stop-color="#141414"/);
const split = +(g.y1 + parseFloat(stop ? stop[1] : '0.279358') * (g.y2 - g.y1)).toFixed(3);
const lines = body.split('\n').map((l) => '    ' + l).join('\n');
const tpl = `---
/*
  The primary logo, from the approved artwork (public/brand/logo-*.svg,
  800 by 216). Every path and stroke below is copied verbatim from
  logo-dark-color.svg; only the colors are left to CSS, so one copy of the
  artwork serves every ground:

    --logo-fg    the letters and the lines   (#141414 on light, #fff on dark)
    --logo-dot   the dot of the i            (#B8890F on light, #EECA57 on dark)

  Those defaults are the supplied assets' own colors (site.css sets them
  per ground). \`bare\` leaves out the falling line (the sticks), for the
  nav and footer, where the client wants the name alone; the line stays
  a brand element. \`mono\` draws the single-color version: the dot takes the
  letter color. Size it with width or height in CSS; the viewBox keeps the
  proportions. Regenerate with scripts/logo-from-svg.cjs, never
  by hand: the artwork is final.
*/
interface Props {
  mono?: boolean;
  /** Without the falling line: the two words alone. */
  bare?: boolean;
  class?: string;
  /** The accessible name. Pass "" when a parent already names it (a link). */
  label?: string;
  /** The i's dot drawn as its own piece (.ud-logo-drop), so a page can
      drop it into its seat; the i's own dot is left clear. */
  drop?: boolean;
}
const { mono = false, bare = false, drop = false, class: cls, label = "unexpected detail" } = Astro.props;
// The i's outline, drawn again for the dropping dot, clipped above ${split}.
const iD = "${iD}";
// Each copy needs its own gradient id (the nav and the footer share a page).
const gid = \`ud-logo-i-\${Math.random().toString(36).slice(2, 8)}\`;
---

<svg
  class:list={["ud-logo", { "ud-logo--mono": mono, "ud-logo--bare": bare, "ud-logo--drop": drop }, cls]}
  viewBox="0 0 800 216"
  fill="currentColor"
  role={label ? "img" : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : "true"}
>
  <g>
${lines}
  </g>
  {drop && (
    <g class="ud-logo-drop">
      <path d={iD} clip-path={\`url(#\${gid}-dot)\`} />
    </g>
  )}
  <defs>
    {drop && (
      <clipPath id={\`\${gid}-dot\`}>
        <rect width="800" height="${split}" />
      </clipPath>
    )}
    <linearGradient id={gid}${grad}>
      <stop class="ud-logo-dot" />
      <stop class="ud-logo-dot" offset="0.279358" />
      <stop offset="0.279358" stop-color="currentColor" />
    </linearGradient>
  </defs>
</svg>

<style>
  .ud-logo {
    display: block;
    overflow: visible;
    color: var(--logo-fg, #141414);
  }
  .ud-logo-dot {
    stop-color: var(--logo-dot, #b8890f);
  }
  .ud-logo--mono .ud-logo-dot {
    stop-color: currentColor;
  }
  /* drop: the dot is its own piece; the i's own dot is left clear. */
  .ud-logo--drop .ud-logo-dot {
    stop-color: transparent;
  }
  .ud-logo-drop path {
    fill: var(--logo-dot, #b8890f);
  }
  .ud-logo--mono .ud-logo-drop path {
    fill: currentColor;
  }
  /* The sticks are the artwork's only rects (the dot's clip is in defs). */
  .ud-logo--bare > g > rect {
    display: none;
  }
</style>
`;
fs.writeFileSync(out, tpl);
