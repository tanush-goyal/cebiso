# Cebiso website

One-page site built with React, Tailwind and shadcn/ui. See `README.md` for how
to run it and where things are.

## UI components

Take components from these sites, and ask before using any other:

- https://ui.shadcn.com: the default. The site is already built on it.
- https://magicui.design: animated components that work alongside shadcn/ui.
- https://untitledui.com: more component styles. Some are paid, so use only the
  free ones unless the owner says they have a licence. They are built on React
  Aria rather than Radix, so check what they add before mixing them in.

When adding a component:

- Use the colours and font set in `src/index.css`, which come from the logo.
- Keep the site professional and not flashy. Use animation sparingly and respect
  reduced-motion settings.
- Check that its licence allows commercial use.

## Publishing

Every change to `main` goes live automatically. Run `npm test` and
`npm run build` before merging.
