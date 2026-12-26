# Cebiso

The Cebiso website: one page, built with React, Tailwind CSS and
[shadcn/ui](https://ui.shadcn.com/) and [Magic UI](https://magicui.design/)
components.

## Run it

    npm install
    npm run dev

`npm test` runs the tests. `npm run build` writes the finished site to `dist/`.

## Where things are

- `src/App.tsx`: the page and most of its text
- `src/components/audience-tabs.tsx`: the managers and employees switch
- `src/components/record-flow.tsx`: the diagram under the headline
- `src/components/contact-form.tsx`: the form
- `src/index.css`: colours and font

## Contact form

Messages go through [FormSubmit](https://formsubmit.co/) to the inbox behind
the code in `.env`. The code stands in for the email address, so the address
isn't published.

**Do this once, after publishing:** send a message from the live site.
FormSubmit emails that address an activation link. Click it, then send a second
message to check that it arrives. Until then, visitors are told their message
wasn't sent. If the site moves to a new domain, repeat this.

## Publish

Every change to `main` is tested, built and published to GitHub Pages by
`.github/workflows/deploy.yml`. In the repository's Settings, Pages, the source
must be "GitHub Actions". "Deploy from a branch" publishes the unbuilt files,
which show as a blank page.

To host it elsewhere, run `npm run build` and upload the contents of `dist/`.
