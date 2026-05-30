# 🚀 Deployment Guide (VPS)

The app is a standard Next.js server with a SQLite database file. It needs a **persistent
disk** (so the `.db` file survives restarts) — i.e. a VPS or any always-on Node host. It is
**not** suited to ephemeral serverless platforms (the SQLite file wouldn't persist).

Two supported paths: **Docker** (recommended) or **bare Node + systemd + nginx**.

---

## Option A — Docker (recommended)

Prerequisites: Docker + Docker Compose on the VPS.

```bash
# 1. Put your real secrets in .env (copy from .env.example)
cp .env.example .env && nano .env       # SMTP, ADMIN_PASSWORD, SESSION_SECRET, Telegram…

# 2. Build & run
docker compose up -d --build
```

- The container runs `prisma migrate deploy` on start, then serves on port **3000**.
- The database is stored on the named volume `tg_data` at `/app/data/prod.db` and persists
  across rebuilds. **Back it up** by copying that file.
- Put nginx (or Caddy) in front for HTTPS — see the nginx snippet below, pointing to
  `http://127.0.0.1:3000`.

Update to a new version:

```bash
git pull && docker compose up -d --build
```

---

## Option B — Bare Node + systemd + nginx

Prerequisites: Node 22+, npm.

```bash
# install & build
npm ci
cp .env.example .env && nano .env         # set DATABASE_URL=file:./prisma/prod.db + secrets
npm run db:deploy                          # prisma migrate deploy
npm run build

# run (foreground test)
npm run start                              # serves on :3000
```

**systemd service** (`/etc/systemd/system/tour-guide.service`):

```ini
[Unit]
Description=Tour Guide Website
After=network.target

[Service]
WorkingDirectory=/srv/tour-guide-site
EnvironmentFile=/srv/tour-guide-site/.env
ExecStart=/usr/bin/npm run start
Restart=always
User=www-data

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable --now tour-guide
```

**Deploy updates:**

```bash
git pull && npm ci && npm run db:deploy && npm run build && sudo systemctl restart tour-guide
```

---

## nginx reverse proxy (HTTPS via certbot)

```nginx
server {
  server_name yourdomain.com;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Then: `sudo certbot --nginx -d yourdomain.com`.

> The app reads the visitor IP from `X-Forwarded-For` for rate limiting, so keep those
> proxy headers.

## Backups

The entire database is one file. Cron a daily copy:

```bash
0 3 * * * cp /var/lib/docker/volumes/<project>_tg_data/_data/prod.db /backups/prod-$(date +\%F).db
```
