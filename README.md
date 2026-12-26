# Cebiso

The Cebiso website: one page, built with React, Tailwind CSS and
[shadcn/ui](https://ui.shadcn.com/) components.

## Run it

    npm install
    npm run dev

`npm test` runs the tests. `npm run build` writes the finished site to `dist/`.

## Where things are

- `src/App.tsx`: the page and most of its text
- `src/components/audience-tabs.tsx`: the managers and employees switch
- `src/components/contact-form.tsx`: the form
- `src/index.css`: colours and font

## Contact form

Messages go through [FormSubmit](https://formsubmit.co/) to the address in
`.env`.

**Do this once, after publishing:** send a message from the live site.
FormSubmit emails that address an activation link. Click it, then send a second
message to check that it arrives. Until then, visitors are told their message
wasn't sent. If the site moves to a new domain, repeat this.

The address in `.env` is visible in the published page. After activation,
FormSubmit gives you a random alias. To hide the address, use the alias in its
place in `.env` and rebuild.

## Publish

Run `npm run build` and upload the contents of `dist/` to any static host.
