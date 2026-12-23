# Project imagery

## The policy

This site does not ship invented product screenshots, stand-in dashboard artwork or
generated "illustrative previews". NavCRM and NAVFarm are client software whose
interfaces show customer data, and an image that only *looks* like the product tells a
visitor less than nothing.

So an exhibit only gets an image when a real, approved one exists:

- **Jemero** and **NavCRM**: public product screens with sample data.
- **NAVFarm**: the console with every farm name and figure replaced by sample data,
  and captioned as such.
- **create-nero-saas**: the help text the CLI prints, set as a terminal.
- **Smart India Hackathon**: a concept mockup, captioned as a mockup.
- **Navfarm.com**: the public homepage.

An exhibit without one sets `redacted` instead of `image`, and the frame shows a
redacted evidence card that says why.

## Adding an image

1. Put the file under `public/images/` (`.webp` or `.avif` for photographic captures).
2. In [`app/config/exhibits.ts`](app/config/exhibits.ts), point the exhibit's `image`
   at it and write `image.alt` and `file.caption` to describe what is actually shown.

The broadsheet renders every capture in greyscale with a multiply blend, so the
original colours do not need to match the page.

## Constraints

- Keep each image well under ~300KB; this is a fully static build with no image service.
- Always give images explicit `width`/`height` (or a fixed `aspect-ratio` box) so
  nothing shifts as they load.
- Only publish an image you are permitted to publish. If that is in any doubt, leave
  the project out.

## The social card

`public/images/social/card.png` (1200×630) is a small front page set
in the site's own typefaces, with the halftone portrait. Its source is
[`scripts/og-card/card.html`](scripts/og-card/card.html), which includes the one-line
headless-Chrome command that regenerates it. It is not part of the build, so the project
has no browser dependency.
