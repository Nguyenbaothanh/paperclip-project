#!/usr/bin/env bash
# setup.sh — one-time local dev environment bootstrap
set -e

echo "→ Installing dependencies..."
npm install

echo "→ Setting up environment files..."
[ -f apps/api/.env ] || cp apps/api/.env.example apps/api/.env
[ -f apps/web/.env.local ] || cp apps/web/.env.example apps/web/.env.local

echo "→ Starting Postgres (docker-compose)..."
docker compose up -d postgres

echo "→ Waiting for Postgres to be ready..."
until docker compose exec -T postgres pg_isready -U owlspire -d owlspire_dev &>/dev/null; do
  sleep 1
done

echo "→ Running database migrations..."
npm run db:migrate

echo "→ Generating Prisma client..."
npm run db:generate

echo ""
echo "✓ Setup complete. Run 'npm run dev' to start the full stack."
echo "  Web:  http://localhost:3000"
echo "  API:  http://localhost:4000"
echo "  DB:   postgresql://owlspire:owlspire_dev@localhost:5432/owlspire_dev"
