# Augustus — homepage reproduction

A static reproduction of the [augustus.com](https://augustus.com/) homepage, built from the page's
rendered markup (copy, structure, section order, and the site's own design tokens: colors, spacing,
and breakpoints).

## What this is

- `index.html` — full homepage markup: header nav with dropdowns, hero, product overview, use cases,
  mission/manifesto, testimonials carousel, "Built on Marble" product slideshow, final CTA, footer,
  and cookie banner.
- `assets/style.css` — styling built on the exact CSS custom properties (colors, spacers, breakpoints)
  extracted from the live site's design tokens.
- `assets/script.js` — mobile menu, nav dropdowns, testimonial autoplay, product tabs, cookie consent.

## Known limitations

The live site is a Next.js app with all of its actual compiled CSS/JS bundles and images/video hosted
on domains (`augustus.com/_next/*`, `a.storyblok.com`) that were not reachable from the environment
this was built in. As a result:

- All body copy, headings, testimonials, product descriptions, and footer/legal text are copied verbatim.
- Colors, spacing scale, and responsive breakpoints match the live site's own design tokens exactly.
- Fonts, icons, logos, and the final-CTA background video are stand-ins (Inter font, simple glyph icons,
  gradient placeholders) since the original asset files could not be fetched.
- Only the homepage was provided/reproduced — linked pages (`/products/*`, `/about`, `/careers`,
  `/contact`, etc.) are not included.

## Viewing locally

Open `index.html` directly in a browser, or serve the folder with any static file server.
