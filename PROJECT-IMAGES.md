# Project imagery

## The policy

This site does not ship invented product screenshots, stand-in dashboard artwork or
generated "illustrative previews". NavCRM and NAVFarm are client software whose
interfaces show customer data, and an image that only *looks* like the product tells a
visitor less than nothing.

So an exhibit only gets a screenshot when a real, approved capture exists. Every
exhibit on the broadsheet carries an image, so a project without one needs a
deliberate decision (a different exhibit, or a layout change) rather than a stand-in.

## Adding an image

1. Put the file under `public/images/` (`.webp` or `.avif` for photographic captures).
2. In [`app/config/exhibits.ts`](app/config/exhibits.ts), point the exhibit's `image`
   at it and write `file.alt` and `file.caption` to describe what is actually shown.

The broadsheet renders every capture in greyscale with a multiply blend, so the
original colours do not need to match the page.

## Constraints

- Keep each image well under ~300KB; this is a fully static build with no image service.
- Always give images explicit `width`/`height` (or a fixed `aspect-ratio` box) so
  nothing shifts as they load.
- Only publish an image you are permitted to publish. If that is in any doubt, leave
  the project out.

## The social card

`public/images/social/card.png` (1200×630) is built from the real F1-75 poster asset,
not from a generic preview image. Its source is
[`scripts/og-card/card.html`](scripts/og-card/card.html), which includes the one-line
headless-Chrome command that regenerates it. It is not part of the build, so the project
has no browser dependency.
