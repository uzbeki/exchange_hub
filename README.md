# Bobur Tours — Uzbekistan Private Guide Website

A warm, illustration-rich, bilingual (English / 日本語) website for an independent
Uzbekistan tour guide — covering **Samarkand, Bukhara, Khiva, Tashkent and the Navoiy
desert**. Its signature feature is **"Talk to the Guide"**: an interactive Q&A where
visitors tap suggested questions *or* just speak, and the guide answers with short
pre-recorded videos.

> **Status:** fully working, shipped with tasteful **placeholders**. To make it real,
> follow [`docs/client-materials-checklist.md`](docs/client-materials-checklist.md).

## ✨ Features

- **Talk to the Guide** — tap-to-branch suggestion buttons **and** voice input (Web Speech
  API) with offline fuzzy/keyword matching (`fuse.js`). Plays the guide's video answers;
  unmatched questions are logged for the guide to record next. No AI/API key required.
- **Marketing site** — home, about, destinations (+ interactive map), tours (+ day-by-day
  itineraries), gallery, contact — with scroll reveals & micro-interactions (Motion).
- **Full backend** — contact & per-tour booking forms → stored in SQLite, with
  **confirmation emails** (to the traveller), **notification emails + Telegram** (to the
  guide), honeypot + rate limiting.
- **Admin inbox** (`/admin`) — password-protected; browse inquiries, change status, and see
  "questions without an answer video".
- **Bilingual** EN/JA throughout (`next-intl`), responsive, accessible, `prefers-reduced-motion`.

## 🧱 Tech stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Motion · next-intl ·
Prisma + SQLite · Nodemailer · iron-session · react-hook-form + zod.

## 🏁 Quick start

```bash
npm install
cp .env.example .env          # set ADMIN_PASSWORD etc. (works out of the box for local dev)
npm run db:migrate            # create the SQLite database
npm run db:seed               # optional: a couple of sample inquiries
npm run dev                   # → http://localhost:3000  (redirects to /en)
```

In development, email and Telegram are **no-ops that log a preview** to the console, so
forms work end-to-end with zero setup. Visit `/admin` and log in with your `ADMIN_PASSWORD`.

## 📁 Project structure

```
src/
  app/[locale]/(site)/   marketing pages (home, about, destinations, tours, gallery, contact, talk)
  app/[locale]/admin/    password-protected inbox
  app/actions/           server actions (inquiry, talk logging, admin auth)
  components/            layout · sections · ui · illustrations · talk · forms · admin
  content/               ← all editable content (site, guide, destinations, tours, talk tree)
  lib/                   db, mailer, telegram, session, rate-limit, validation, talk matching/speech
  emails/                HTML email templates
  i18n/ + messages/      next-intl config + UI strings (en.json, ja.json)
prisma/                  schema.prisma (SQLite) + migrations + seed
public/videos/           ← drop the guide's answer clips here (see docs)
docs/                    materials checklist, video production guide, content + deployment guides
```

## 📚 Docs

- [`docs/client-materials-checklist.md`](docs/client-materials-checklist.md) — **what the guide must provide**.
- [`docs/video-production-guide.md`](docs/video-production-guide.md) — the 25 Talk clips: scripts, specs, naming.
- [`docs/content-authoring.md`](docs/content-authoring.md) — how to edit text, tours, destinations.
- [`docs/deployment.md`](docs/deployment.md) — Docker or systemd + nginx on a VPS.

## 🔑 Environment

See [`.env.example`](.env.example). Only `DATABASE_URL` is required for local dev; SMTP,
Telegram, `ADMIN_PASSWORD` and `SESSION_SECRET` are needed for real email/notifications and
admin access in production.

## 📦 Pushing to your own GitHub repo

This project was scaffolded standalone (no git history). To put it in a fresh repo:

```bash
cd tour-guide-site
git init
git add .
git commit -m "Initial commit: Uzbekistan tour guide website"
git branch -M main
git remote add origin git@github.com:<you>/<your-repo>.git
git push -u origin main
```

`.env` and the SQLite `*.db` files are gitignored — your secrets and data stay local.

## 🚀 Deploy

SQLite needs a persistent disk, so deploy to a **VPS** (not ephemeral serverless). The
fastest path:

```bash
cp .env.example .env && nano .env
docker compose up -d --build
```

Full instructions (including bare systemd + nginx + HTTPS) in
[`docs/deployment.md`](docs/deployment.md).

---

Built with care. Placeholders are clearly marked and centralised — swap them out and you're
live. 🇺🇿
