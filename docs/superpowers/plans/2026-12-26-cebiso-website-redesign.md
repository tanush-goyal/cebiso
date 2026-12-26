# Cebiso Website Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the plain HTML site with a one-page React site in look 2, with a form that delivers through FormSubmit.

**Architecture:** Vite builds a single static page. `App.tsx` holds the page; the audience switch and the form are their own components; sending is a separate function so its failure handling can be tested alone.

**Tech Stack:** Vite, React, TypeScript, Tailwind 4, shadcn/ui, Vitest, Testing Library.

**Spec:** docs/superpowers/specs/2026-12-26-cebiso-website-redesign-design.md

## Global Constraints

- Copy, colours and components exactly as in the spec; Bricolage Grotesque bundled locally.
- No scroll animations, gradients, invented customers or statistics.
- Text contrast at least 4.5:1. No sideways scrolling at 320px.
- Tests must never send a real message to FormSubmit.

## Review Focus

- FormSubmit answers 200 with `success: "false"`: show the failure message (Task 1).
- The connection hangs: give up after 15 seconds and show the failure message (Task 1).
- Fields containing only spaces: treated as empty (Task 2).
- Send pressed twice: only one message goes out (Task 2).
- JavaScript is off: a short text version of the pitch appears (Task 3).

### Task 1: Project setup and sending

**Files:** Delete the old `index.html`, `styles.css`, `script.js`, `favicon.svg`, `fonts/`. Create `package.json`, `vite.config.ts`, `tsconfig.json`, `components.json`, `.gitignore`, `.env`, `src/index.css`, `src/lib/utils.ts`, `src/lib/send-message.ts`, `src/components/ui/*`. Test: `src/lib/send-message.test.ts`.

**Interfaces:** Produces `type Message = { reason: string; name: string; email: string; message: string; _honey: string }` and `sendMessage(endpoint: string, message: Message): Promise<void>`, which rejects on any outcome other than confirmed delivery.

- [x] Test: resolves for `{success:"true"}` and posts JSON containing the four fields, `_honey` and `_subject`.
- [x] Test: rejects for 200 `{success:"false"}`, for a 500, and for a network error; passes an abort signal.
- [x] Run `npm test`; expect failure. Implement. Run again; expect pass. Commit.

### Task 2: Audience switch and form

**Files:** Create `src/components/audience-tabs.tsx`, `src/components/contact-form.tsx`, with a test beside each.

**Interfaces:** Consumes `sendMessage`. Produces `AudienceTabs()` and `ContactForm({ endpoint }: { endpoint?: string })`.

- [x] Test: managers view shows first with no action items; choosing employees shows "Your whole year counts" and "Suggested action items".
- [x] Test: empty and spaces-only submits show errors, focus the first bad field and send nothing; a malformed email is rejected.
- [x] Test: success clears fields; failure keeps them; missing endpoint says the message wasn't sent; a second press while sending sends nothing.
- [x] Run; expect failure. Implement. Run; expect pass. Commit.

### Task 3: Page

**Files:** Create `index.html`, `public/icon.png`, `src/assets/logo.webp`, `src/App.tsx`, `src/main.tsx`; rewrite `README.md`. Test: `src/App.test.tsx`.

- [x] Test: one `h1` with the spec headline; About us and Contact links target existing section ids; stealth and team copy present.
- [x] Run; expect failure. Implement, including the `noscript` text. Run; expect pass.
- [x] Run `npm run build`; expect success. View at 320, 390, 820 and 1280px: no sideways scroll, no console errors, keyboard focus visible. Commit.
