# cebiso

One-page website for Cebiso. Plain HTML, CSS and JavaScript with no build step.

- `index.html`: page content
- `styles.css`: styling (colours and fonts are set at the top)
- `script.js`: the example year chart and the contact form

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000.

## Connect the contact form

Submissions need somewhere to go. Create a form endpoint with a form service
or your own backend, then put its URL in `index.html`:

    <form id="contact-form" data-endpoint="https://..." ...>

The form POSTs `reason`, `name`, `email` and `message` as form data and treats
any 2xx response as sent. The endpoint must allow cross-origin requests from
the site. Until it is set, visitors are told that their message was not sent.

## Deploy

Upload the folder as it is to any static host.
