# Voski Music Studio

Website for [Voski Music Studio](https://voskimusicstudio.com.au), a strings school in Lindfield and Chatswood.

## Stack

- [Astro 7](https://astro.build): static pages, client-side routing (`<ClientRouter />`) and hover prefetch, so navigation feels like a single-page app.
- [Tailwind CSS 4](https://tailwindcss.com): design tokens live in `src/styles/global.css` (`@theme`). There is no `tailwind.config` file.
- Astro Fonts API: Jost and Newsreader are self-hosted with size-matched fallbacks. See `fonts` in `astro.config.mjs`.
- Images are served from Uploadcare. `src/lib/img.ts` builds resized and cropped URLs and `srcset` strings.
- Netlify hosts the site and handles the `contact` and `book-a-musician` forms. Forms submit in the background (`src/scripts/netlify-forms.ts`) and fall back to `/thanks` without JavaScript.
- Brevo handles the newsletter. The events page embeds EventsCalendar.co.

## Requirements

Node 24 (see `.nvmrc`). Astro 7 needs Node 22.23.4 or later.

```sh
nvm use
npm install
```

## Commands

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the dev server at http://localhost:4321 |
| `npm run check`   | Type-check all `.astro` and `.ts` files       |
| `npm run build`   | Type-check, then build the site to `dist/`    |
| `npm run preview` | Serve the built site locally                  |
| `npm run format`  | Format the code with Prettier                 |

Astro 7 runs `astro dev` in the background. Use `npx astro dev stop` to stop it.

## Where to edit content

| Content                                | File                                   |
| -------------------------------------- | -------------------------------------- |
| Phone, email, locations, social links  | `src/data/site.ts`                     |
| Navigation                             | `src/data/site.ts`                     |
| Programs (the `/service/<slug>` pages) | `src/data/programs.ts`                 |
| FAQs                                   | `src/data/faq.ts`                      |
| Testimonials                           | `src/data/testimonials.ts`             |
| Announcement bar above the header      | `src/components/AnnouncementBar.astro` |

Do not change program slugs or form field names. Search engines index the program URLs, and Netlify stores form submissions by field name.

## Notes

- `prettier-plugin-astro` is pinned to 0.14.1. Version 1.x adds spaces before punctuation after links ("tuition ,").
- `compressHTML` is set to `true`. Astro 7's default (`'jsx'`) removes the space between text and a link on the next line.
