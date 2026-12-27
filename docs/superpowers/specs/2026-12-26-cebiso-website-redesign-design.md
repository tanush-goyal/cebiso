# Cebiso website redesign

> **Updated 2026-12-27.** The owner asked for a more dynamic page that looks less
> generated, the "Two sides" colours, more confident wording, and a clear
> statement of what Cebiso does. This section replaces "The page", "Look" and
> "Magic UI additions" below, and the ban on scroll animation. Goals, form
> behaviour and the rule against unsupported claims still stand.

## Current design

**Idea.** A person's year fills in and becomes a review. The visitor can drag
through it.

1. **Opening:** "Performance reviews you can stand behind", then a sentence that
   says what Cebiso is and does.
2. **See a year become a review:** a slider from January to December. It plays
   once by itself and stops as soon as someone uses it.
3. **March matters as much as December:** the same examples in two moving rows,
   with a pause button.
4. **Managers and employees**, side by side: a list Cebiso has already ticked
   off, and suggested action items to tick.
5. **About us:** "Built by industry experts". The two halves of the logo join on
   scrolling.
6. **Questions**, then the **form**, then the name at full width.

**Colours.** Managers are teal `#015347` and mint `#c8f1de`; employees are coral
`#f69557` and peach `#ffdfca`. The logo joins the two: teal, coral and
orange-red `#d15227`. Pale mint `#e8fbf2` and white are the backgrounds.

**Font.** Figtree throughout (Open Font License), chosen to match the round letters in
the logo. It replaces Bricolage Grotesque and is stored with the site.

**Shapes.** Buttons are fully round, panels are square. No shadows, gradients,
divider lines or small labels above headings. Headings fit on two lines.

**Components.** shadcn/ui: Button, Slider, Accordion, Input, Textarea, Radio
Group, Label. Magic UI: Text Animate, Marquee, Blur Fade. Untitled UI: Checkbox
(MIT licence, built on React Aria).

**Reduced motion.** The slider starts at December, the rows stand still and wrap,
and the logo is already joined.

## Intent

Cebiso is a performance management startup in stealth mode, launching soon. The
site should make it look credible to people hearing about it for the first time
and get the right ones to join or make contact. The owner wants it to look
different from the current site: professional and polished, not flashy.

(The "credible first impression" purpose is our reading; the owner has not
corrected it.)

## Goals

- Explain the two benefits: managers stop gathering and consolidating
  information, and employees get a complete, correct record with suggested
  action items.
- Say that Cebiso is in stealth mode and launching soon.
- An About us section that mentions the team in general terms.
- One form for joining the team or contacting Cebiso.
- Replace the current site completely.

## Non-goals

Team names or photos, pricing, blog, login, multiple pages, analytics, dark
mode, and details of how the product works.

## Anti-goals

- Looking like the current site (slab serif, block chart). Green is fine now
  that it comes from the logo.
- Looking flashy: no scroll animations, gradients or decorative effects.
- Claims we cannot support: no invented customers, statistics or testimonials.
- A form that appears to work but loses messages.

## Approaches

Three looks were mocked up, all with shadcn/ui components:

1. Clear record: white and blue, opens with an example record. Explains
   fastest, but is the most familiar business-software look.
2. **Both sides (picked by the owner):** plum and pink, opens with a switch
   between managers and employees. Speaks to both audiences.
3. Quiet statement: deep blue, form at the top. Best for contact, says least
   about the product.

The owner asked for shadcn/ui components. They need React and a build step, so
the plain HTML site becomes a Vite, React, TypeScript and Tailwind project that
builds to static files (our call). Next.js was not chosen because a single
static page needs no server.

## The page

    Cebiso                              About us  [Contact]

                  One record that
               both sides can trust
        Short explanation. Launching soon.
                  [Get in touch]

    ---- mint band ----------------------------------------
              ( For managers | For employees )
      Heading and paragraph          Example card
    -------------------------------------------------------

      About us       Who we are, stealth mode, the team

    ---- teal band ----------------------------------------
      Join us or                     White card with form
      get in touch
    -------------------------------------------------------
    Cebiso                      Performance management, launching soon

**Header.** Wordmark, an About us link and a Contact button. Both scroll to
their sections.

**Opening.** "One record that both sides can trust", followed by "Cebiso
captures contributions through the year, so reviews take managers less time and
treat employees fairly. Launching soon." The button goes to the form.

**Managers and employees switch.** Managers is selected first. The same example
person appears in both views, so the switch shows one record from two sides.

- For managers: "The gathering is done for you". Contributions are already
  collected and consolidated at review time. The card shows three dated
  contributions.
- For employees: "Your whole year counts". Contributions are captured
  completely and correctly, with suggested action items. The card shows the
  same contributions plus two suggested action items.
- Each card says it is an example. Its items are not interactive.

**About us.** "Cebiso is a performance management startup, built by a team of
industry experts and brilliant minds." Then: "We're in stealth mode while we
build, and we'll launch soon."

**Form.** Join the team or Contact us, then name, email and message, all
required. The Get in touch and Contact buttons do not preselect a choice; Join
the team is the default.

**Footer.** Wordmark and one line.

## Look

- Colours, changed by the owner during the build from plum to match the logo:
  teal `#015347`, near-black green text `#051e11`, mint `#dcf3e5`, pale mint
  `#eef8f2`, muted text `#47615a`, white. The logo's brighter greens stay in the
  logo, because white text on them is hard to read.
- Type: Bricolage Grotesque throughout, stored with the site, not loaded from
  another service.
- shadcn/ui components: Button, Card, Tabs, Radio Group, Input, Textarea, Label.
- The owner's logo in the header and footer. The browser tab icon is
  the owner's SVG of the "C"; phones use a PNG of it for home screen shortcuts.
- On phones everything becomes one column, headings shrink, and nothing scrolls
  sideways. The switch stays above its content.

## Magic UI additions

Added at the owner's request after launch, kept few so the site stays calm:

- **Animated beam:** a diagram under the headline. The example's three months
  flow into Cebiso, then on to the manager and the employee. The light passes
  twice and stops.
- **Dot pattern:** a still, faint backdrop behind the headline.
- **Blur fade:** the example record fills in line by line when switching views.

## Form behaviour

- Errors appear beside each field and focus moves to the first one.
- While sending, the button is disabled and reads "Sending…".
- Success: "Message sent. We'll reply by email." and the fields clear.
- Failure: "Your message wasn't sent. Please try again in a few minutes." and
  what the visitor typed stays.
- Messages go through FormSubmit to the inbox the owner chose. The address is
  set in one place, `VITE_FORM_ENDPOINT` in `.env`. If it is missing, the form
  says plainly that the message was not sent.
- FormSubmit can answer with a 200 status and `success: "false"` (for example,
  before the inbox is activated). Only `success: "true"` counts as sent.
- A hidden `_honey` field catches simple spam bots.

**Needed from the owner at launch:** FormSubmit emails an activation link the
first time the live site's form is used. Messages are not delivered until it is
clicked. `.env` holds
the code FormSubmit gave for the inbox, so the address is not published.

## Quality

- Works with a keyboard and screen reader, with visible focus and text contrast
  of at least 4.5:1, including the unselected switch label.
- Respects reduced-motion settings.
- Title, description and social preview text are set.
- Automated tests cover the switch and every form outcome. The page is also
  checked visually at phone, tablet and desktop widths.

## Removing the current site

Delete `index.html`, `styles.css`, `script.js`, `favicon.svg` and the Aleo and
Atkinson fonts with their licences. Rewrite the README. Git history keeps the
old version. Any copy hosted elsewhere must be replaced by the owner.

## Left to the builder

Exact spacing, file structure, test tools and small wording changes that keep
the meaning.
