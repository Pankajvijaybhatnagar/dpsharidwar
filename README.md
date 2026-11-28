# Haridwar DPS, Pherupur: School Website

Next.js 16 (App Router) + Tailwind CSS v4 + Motion. All pages are statically prerendered.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit content

| What | File |
| --- | --- |
| Contact details, CBSE numbers, external links, navigation, notice-board ticker | `lib/site.ts` |
| All page text (messages, rules, facilities, gallery, news, downloads) | `lib/content.ts` |
| Colours & fonts | `app/globals.css` (`@theme`) and `app/layout.tsx` |

### Photos & logo
- All 177 school photos are in `public/photos/` (`p001.jpg` … `p177.jpg`, resized to max 1920px), and every one is
  listed exactly once in an album in `lib/photos.ts`. The gallery (`/gallery`) shows every album.
- To add photos: drop them in `public/photos/`, add `p(n, width, height, alt)` entries to an album in `lib/photos.ts`.
- Pages pick photos with `photo(n)` / `album("slug")`. Facilities and news items use a `photo` / `image` number in `lib/content.ts`.
- Logo: `public/logo.webp`, rendered everywhere by `components/Emblem.tsx`. Replace that one file to change it.

## Pages

`/` · `/about` · `/about/motto` · `/about/vision-mission` · `/about/objectives` · `/about/logo` ·
`/about/committees` · `/leadership/{founder,president,principal}` · `/infrastructure` · `/admissions` ·
`/academics` · `/academics/secondary` · `/parents` · `/students` · `/gallery` · `/news` · `/downloads` · `/contact`

## Content to confirm with the school before launch

Source: `docs/Haridwar_DPS_Website_Content_Review (1).pdf`. Some items were not available in the source, so
generic wording was used instead:

- Fee structure amounts, transport rules, uniform details, holiday list, and SMC/POCSO/PTA member lists
  (the pages tell visitors to contact the school office).
- Lotus symbol meaning (`logoSymbols` in `lib/content.ts`). The source text was incomplete.
- President's and Principal's names (currently shown by role only).
- Facility descriptions, learning-stage descriptions and three news items (Foundation Day, Yoga Day, Harela)
  are written from the gallery and page headings. Replace them with real news.
- Download links point to the existing site's pages. Upload the PDFs to `public/files/` and update `downloads`.
- The emblem is an SVG drawn to match the four described symbols. Swap in the official logo if preferred.
- Senior-class timings (the source only covers Nursery–VIII).
- **Secondary page (`/academics/secondary`)**: which streams (Science PCM/PCB, Commerce, Humanities) and electives
  are actually offered, the subject lists, and the "leads towards" career examples (`streams` in `lib/content.ts`).
  All three streams are shown, with a note that they are confirmed at admission.
"# dpsharidwar" 
