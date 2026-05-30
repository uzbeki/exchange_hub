# ✍️ Content Authoring Guide

All site content lives in typed files under `src/content/`. No CMS — just edit these and
the site updates. Every visible string is bilingual: `{ en: "English", ja: "日本語" }`.

| File | Controls |
|---|---|
| `site.ts` | Brand name, guide name, email, phone, WhatsApp, Telegram, Instagram, city, tagline. |
| `guide.ts` | About-page bio/story, languages, "facts", testimonials. |
| `destinations.ts` | The 5 regions: names, taglines, descriptions, highlights, best time, map position, accent colour. |
| `tours.ts` | Tours: names, summaries, durations, prices, regions, highlights, includes, day-by-day itinerary, `featured` flag. |
| `talk/conversation.ts` | The Talk Q&A tree (see the video production guide). |

UI chrome strings (nav labels, button text, form labels) live in
`messages/en.json` and `messages/ja.json`.

## Common edits

**Add a tour:** copy a block in `tours.ts`, give it a unique `slug`, fill the fields. It
appears automatically on `/tours` and gets its own `/tours/<slug>` page (with the booking
form). Set `featured: true` to surface it on the home page.

**Change a destination's colour:** edit its `accent` hex in `destinations.ts` — it tints
the card and map marker.

**Move a map pin:** edit the destination's `map: { x, y }` (0–100 across the stylised map).

**Add/edit a Talk question:** see
[`video-production-guide.md`](./video-production-guide.md) → "Want to add a new question".

## Swapping placeholders for real photos

Components currently render `<PlaceholderImage>`. To use a real photo, replace it with
Next's `<Image>` pointing at a file in `public/photos/…`. The intended path is already in
each content item's `image` field. Example:

```tsx
// before
<PlaceholderImage accent={destination.accent} className="h-52 w-full" />
// after
<Image src={destination.image} alt={pick(destination.name, locale)} fill className="object-cover" />
```
