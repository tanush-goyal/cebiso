# Cebiso

The Cebiso website: one page, built with React, Tailwind CSS and
[shadcn/ui](https://ui.shadcn.com/), [Magic UI](https://magicui.design/) and
[Untitled UI](https://www.untitledui.com/react) components.

## Run it

    npm install
    npm run dev

`npm test` runs the tests. `npm run build` writes the finished site to `dist/`.

## Where things are

- `src/App.tsx`: the page and most of its text
- `src/components/year-record.tsx`: the slider that fills in a review
- `src/lib/example-year.ts`: the example person’s twelve months
- `src/components/work-marquee.tsx`: the moving rows of examples
- `src/components/two-sides.tsx`: what managers and employees get
- `src/components/questions.tsx`: questions and answers
- `src/components/joining-mark.tsx`: the large logo in About us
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
