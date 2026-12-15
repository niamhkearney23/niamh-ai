# N1AMH AI

One-page editorial site for N1AMH AI — practical AI guides. Colour-block
sections in acid lime, tomato red, clay brown and white; a condensed serif
(Instrument Serif) for statements, extra-wide all-caps (Archivo at 125%
width) for labels, and a heavy didone (Bodoni Moda) in the logotype. The
fixed nav uses `mix-blend-difference`, so it changes colour over each
section on its own.

## Stack

- [Next.js](https://nextjs.org) (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- [Resend](https://resend.com) for newsletter signups
- Vercel Web Analytics

## Structure

- `src/app/page.tsx` — the whole homepage: hero, intro, about, guides,
  statement band, work with me, concept demos, AI stack, newsletter
- `src/app/guides/[slug]/page.tsx` — individual guide pages (each a
  mini playbook: metadata, prompt blocks, callouts)
- `src/lib/guides.ts` — all guide content; add an object to the
  `guides` array to publish a new guide (each has `blocks`:
  text/prompt/callout)
- `src/lib/stack.ts` — content for the "things I'm actually using" section
- `src/components/` — layout (header/footer), sections, and shared UI
  (copy-prompt, guide rows, callouts, toast, etc.)
- `src/lib/demos.ts` — the concept demos shown in the cover-flow
- `public/demos/` — those demos as working static pages, plus their
  preview clips (`public/demos/previews/`)

## Concept demos

Three small working demos (a law firm dashboard, a follow-up
automation and a booking website) sit in a 3D cover-flow after "Work
with me". The front one plays a short silent preview while the section
is on screen (not under reduced motion or data saver). They're concept demos with invented businesses and data, not
client work; every page says so and is marked `noindex`.

The pages are copied from `demos/` in
[niamhkearney23/cloak](https://github.com/niamhkearney23/cloak), which
also has the script that records them. To update one, change it there,
then copy `demos/<name>/index.html` and `demos/profile.js` into
`public/demos/`. The previews are cut from that script's recordings at
2x speed, in WebM (VP9) and MP4 (H.264), with the first frame as the
poster.

## Newsletter signup

`src/app/api/subscribe/route.ts` adds emails to a Resend Audience. To
enable it, set in `.env.local` (or your Vercel project's environment
variables):

```
RESEND_API_KEY=...
RESEND_AUDIENCE_ID=...
```

Without these set, the signup form still renders and submits, but the
API responds with a friendly "couldn't save that" error instead of
silently pretending to succeed.

## Analytics

Vercel Web Analytics is wired in via `@vercel/analytics` — no extra
config needed once the site is deployed on Vercel with Web Analytics
enabled for the project (Project → Analytics tab).

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
