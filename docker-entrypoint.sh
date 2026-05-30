#!/bin/sh
set -e

# Apply any pending database migrations against the persistent SQLite volume,
# then start the Next.js server.
echo "→ Applying database migrations…"
npx prisma migrate deploy

echo "→ Starting server on port ${PORT:-3000}…"
exec npm run start -- -p "${PORT:-3000}"
