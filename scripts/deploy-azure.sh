#!/usr/bin/env bash
set -euo pipefail

root="$HOME/smart-parking"
release="${1:?Pass the extracted release directory}"
database="$root/shared/parking.db"
service=smart-parking.service

exec 9>"$root/.deploy.lock"
flock -w 60 9

cd "$release"
test -r "$root/shared/.env"
ln -s "$root/shared/.env" .env
npm ci --include=dev
npm run build

# Quiesce the app before backing up or migrating its writable database.
sudo -n /usr/bin/systemctl stop "$service"
if [[ -f "$database" ]]; then
    backup="$(mktemp "$root/backups/parking.XXXXXX")"
    sqlite3 "$database" ".backup '$backup'"
    printf 'SQLite backup saved to %s\n' "$backup"
fi
./node_modules/.bin/prisma migrate deploy
node --env-file=.env --import tsx prisma/seed-hosted.ts "$root/shared/demo-credentials.json"

ln -sfnT "$release" "$root/current.next"
mv -Tf "$root/current.next" "$root/current"
sudo -n /usr/bin/systemctl start "$service"

for attempt in {1..15}; do
    if curl --fail --silent --max-time 3 http://127.0.0.1:3001/login > /dev/null; then
        printf 'Smart Parking is serving %s\n' "$release"
        exit 0
    fi
    sleep 2
done
printf 'Smart Parking failed its startup check. Inspect systemd logs.\n' >&2
exit 1
