# ✅ Materials Checklist — what the guide needs to provide

The site is fully built and live with **placeholders**. To go from placeholder to real,
provide the items below. Each one maps to a specific file or content entry, so swapping
them in is quick and requires little or no coding.

---

## 1. Text & details — `src/content/`

- [ ] **Brand & contact** → `src/content/site.ts`
  - Real brand/guide name, email, phone, WhatsApp number, Telegram username, Instagram, city.
- [ ] **Your bio & story** → `src/content/guide.ts`
  - Short intro, 2–3 paragraph story, languages, "facts" (based in / guiding since / etc.).
- [ ] **Testimonials** → `src/content/guide.ts`
  - 3+ real reviews (with traveller permission): name, country, quote. EN + JA.
- [ ] **Tours** → `src/content/tours.ts`
  - Real itineraries: names, summaries, day-by-day, durations, **prices**, what's included.
- [ ] **Destinations** → `src/content/destinations.ts`
  - Tweak descriptions/highlights/best-time if you'd like your own wording.

> Every text field exists in **English and Japanese** (`{ en: "…", ja: "…" }`). Provide
> both; if Japanese isn't ready, we can start EN-only and add JA later.

## 2. Photos — `public/`

Provide high-res landscape photos (JPG/WebP, ~2000px wide). A suggested shot list:

- [ ] **Portrait of you** (for the About page & home) — friendly, well-lit.
- [ ] **Hero shots** — 2–3 stunning wide images (Registan, Khiva walls at sunset, desert).
- [ ] **One signature photo per destination** (Samarkand, Bukhara, Khiva, Tashkent, Navoiy).
- [ ] **One cover photo per tour.**
- [ ] **Gallery** — 12–20 of your best images from the road.

> Drop them in `public/photos/…` and we'll point the `image` fields at them (the
> `PlaceholderImage` components get replaced with real `<Image>`s).

## 3. Talk videos — `public/videos/`

- [ ] **25 short clips** (23 answers + a welcome + a fallback).
  - Full scripts, file names and recording specs are in
    **[`video-production-guide.md`](./video-production-guide.md)**.
  - Save as `public/videos/<id>.mp4` (+ poster `public/videos/posters/<id>.jpg`).

## 4. Accounts & secrets — `.env` (kept private, never committed)

- [ ] **SMTP** mailbox for sending emails: host, port, username, password, from-address.
- [ ] **GUIDE_NOTIFY_EMAIL** — where new-inquiry alerts should land (your inbox).
- [ ] **Telegram bot** (optional but recommended): create a bot via @BotFather →
  `TELEGRAM_BOT_TOKEN`, and your chat id → `TELEGRAM_CHAT_ID`.
- [ ] **ADMIN_PASSWORD** — to log into `/admin`.
- [ ] **SESSION_SECRET** — a long random string (`openssl rand -base64 32`).

---

### Priority order (to launch fastest)

1. **site.ts** (name + contact) and **.env** (SMTP + admin) → forms & emails go live.
2. **Portrait + a few hero/destination photos** → the site looks real.
3. **Welcome + a handful of the most common Talk videos** (who-are-you, which-tour,
   price, how-book, safety) → the signature feature comes alive.
4. The rest of the videos, full gallery, and Japanese translations over time.
