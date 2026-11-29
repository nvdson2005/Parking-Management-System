# Smart Parking MVP

A demo-ready smart parking management system covering customer, staff, and
manager workflows: self-service vehicle registration with QR codes, live
availability, reservations, staff entry/exit with simulated payment, exception
handling, manager lot/tariff/capacity administration, reports, an event
simulator, an access log, and data purge. Vietnamese and English are both
supported with a per-request language toggle.

Built with Next.js 15 (App Router), React 19, Prisma + SQLite, and Zod.

## Prerequisites

- **Node.js ≥ 20**
- npm (bundled with Node)

## Run the demo locally

Clone the repository and open its folder:

```bash
git clone https://github.com/nvdson2005/Parking-Management-System.git
cd Parking-Management-System
```

```bash
npm ci
cp .env.example .env              # fresh checkout
npx prisma migrate deploy
npx prisma generate
npm run db:seed
npm run dev
```

Keep the development server running and open http://localhost:3000/login.
Use the [seeded demo accounts](#demo-accounts) and follow the
[demo walkthrough](#demo-walkthrough). Use separate browser profiles for the
customer, staff, and manager so each role keeps its own session.

`npx prisma migrate reset --force` runs the migrations **and** the seed script
(`prisma/seed.ts`) after erasing the configured database. Use it only to reset
a disposable demo database. The fresh setup above creates the pilot lot
(zones A, B, C), tariffs, and demo accounts.

After pulling changes that add a migration (for example
`prisma/migrations/20261123100000_a65_indexes`), apply it without losing your
data:

```bash
npx prisma migrate deploy   # applies new migrations only, keeps existing rows
npx prisma generate         # refresh the Prisma client
```

Plates on parking sessions that ended (vehicle exited) more than 12 months ago
are masked automatically, together with the plate in their EX-02 exit notes
(client answers Q35, Q44): once about 60 s after the server starts,
then every 24 h. The run appears in the access log as `PURGE` with no user.
The Manager button on `/manager/access-log` still runs it on demand.

Who sees a full plate (Q46): a Manager always; the owner on their own
vehicles and history; Staff only while the session is open. Staff see a
masked plate showing only the last 3 letters or digits (`51F-123.45` →
`***-**3.45`, SRS FR-42) on sessions that have ended, also inside the
EX-02 note. A plate typed by hand into a free-text staff note is shown as written.

## Tests

```bash
npm test        # vitest run — full suite
npm run lint
npm run build   # production build / type-check
npx vitest run tests/lookup.test.ts            # one file
```

The suite uses a separate `prisma/test.db` that `tests/global-setup.ts`
recreates on every run (`prisma db push --force-reset`).

`npm test` and `npm run build` first run `prisma generate` (`pretest`, `prebuild`),
so the Prisma client matches the checked-out schema. After switching to a branch
with new migrations, a direct `npx vitest run …` or `npx next build` uses the old
client and fails with errors such as `Property 'entryGate' does not exist`: run
`npx prisma generate` first.

The production build fetches Geist and Geist Mono from Google Fonts. Ensure
`fonts.googleapis.com` is reachable when building.

Some simulator tests (`tests/simulator.test.ts`, large `simulateLive` runs) can
exceed vitest's default 5 s timeout on slower machines. If only those fail,
check them with a longer timeout:

```bash
npx vitest run tests/simulator.test.ts --testTimeout=60000
```

## Verification

The automated suite covers the API, services, RBAC, i18n key
parity, fee/exception logic and the live-availability stream. In addition, the
demo flows were walked through in a real Chromium browser (Playwright) using
separate browser contexts per role. That pass confirmed, at a **375px** viewport
with no horizontal overflow, each customer/staff/manager/auth page listed below;
the **VI ↔ EN** toggle switching every page's header between languages; a
rendered customer **QR image** with nonzero natural dimensions; and a Zone A
motorbike reservation made in the customer context dropping the live free count
on the staff page (150 → 149) via the SSE stream.

## Demo accounts

The local demo accounts below share the password **`password123`**.

| Role | Email | Count |
|---|---|---|
| Manager | `manager1@demo.local`, `manager2@demo.local` | 2 |
| Staff | `staff1@demo.local`, `staff2@demo.local` | 2 |
| Customer | `customer01@demo.local` … `customer15@demo.local` | 15 |

Each customer is seeded with one motorbike. Odd-numbered customers are in the
`STUDENT` fee group, even-numbered in `LECTURER_STAFF`.

### Hosted demo accounts

The Azure deployment creates these accounts after database migrations:

| Role | Login email |
|---|---|
| Manager | `hosted-manager@demo.local` |
| Staff | `hosted-staff@demo.local` |

Each account has a generated password. The VM deploy user can read them from
`~/smart-parking/shared/demo-credentials.json` in a private SSH session.
Redeployments preserve existing accounts and passwords. See the
[Azure deployment guide](docs/azure-cd.md).

## Pages

- **Customer:** `/customer`, `/customer/vehicles`, `/customer/reservations`, `/customer/history`
- **Staff:** `/staff`, `/staff/entry`, `/staff/exit`, `/staff/sessions`, `/staff/sessions/[id]`, `/staff/lookup` (vehicle, session and reservation lookup by plate / QR / RFID)
- **Manager:** `/manager`, `/manager/lots`, `/manager/tariffs`, `/manager/accounts`, `/manager/reports`, `/manager/simulator`, `/manager/access-log`, `/manager/payments`
- **Auth:** `/login`, `/register`

## API

| Method | Path | Role | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | public | Customer sign-up |
| POST | `/api/auth/login` | public | Log in |
| POST | `/api/auth/logout` | any | Log out |
| POST | `/api/lang` | any | Set language (`vi` / `en`) |
| GET/POST | `/api/vehicles` | Customer | List / add vehicles (QR + RFID assigned) |
| DELETE | `/api/vehicles/[id]` | Customer | Remove a vehicle |
| GET/POST | `/api/reservations` | Customer | List / create reservations |
| POST | `/api/reservations/[id]/cancel` | Customer | Cancel a reservation |
| GET | `/api/availability` | any auth | Current free/open/reserved counts |
| GET | `/api/availability/stream` | any auth | Live availability (SSE) |
| POST | `/api/events/entry` | Staff/Manager | Record an entry (QR / RFID / plate); `confirmEarly: true` admits a vehicle that arrives before its reservation time; optional `gate` (`GATE-1` default, `GATE-2`) and `source` (`DEVICE` default, `MANUAL`; the Staff form sends `MANUAL`) |
| POST | `/api/events/exit/preview` | Staff/Manager | Preview exit fee |
| POST | `/api/events/exit/confirm` | Staff/Manager | Confirm exit + simulated payment; optional `gate` (`GATE-1` default, `GATE-2`) and `source` (`DEVICE` default, `MANUAL`) |
| GET/POST | `/api/lots`, PATCH `/api/lots/[id]` | Manager | Lot info, status (active/suspended) and opening hours `openTime`/`closeTime` (HH:mm, as a pair or both `null`; information only, Q37) |
| POST `/api/zones`, PATCH `/api/zones/[id]` | Manager | Zone and capacity management |
| GET/PUT | `/api/tariffs` | Manager | View / edit tariffs |
| GET/POST | `/api/accounts`, PATCH `/api/accounts/[id]` | Manager | Staff/manager account management; PATCH takes `{ locked }` or a customer's `{ userGroup }` matching a pending request (Q38). Responses never include the password hash |
| POST | `/api/account/group-request` | Customer | Ask a Manager to change one's fee group: `{ group }` (Q38) |
| GET | `/api/reports?from=&to=` | Manager | Reports over a date range (includes `utilisationBySlice` per zone and vehicle type) |
| GET | `/api/notifications` | any auth | Own notifications (newest first) and unread count |
| POST | `/api/notifications/read` | any auth | Mark own notifications read (`{ ids? }`, all when omitted) |
| POST | `/api/simulator` | Manager | `live` / `history` / `exception` triggers |
| POST | `/api/purge` | Manager | Mask old plate data now (it also runs automatically every 24 h) |
| GET | `/api/staff/lookup?method=PLATE\|QR\|RFID&identifier=` | Staff/Manager | Vehicle, open session and active reservation; logs `VIEW_FULL_PLATE`; 404 when no vehicle matches |
| GET | `/api/staff/reservations?zoneId=` | Staff/Manager | Active (pending, not expired) reservations, earliest arrival first |
| GET | `/api/sessions?status=OPEN\|CLOSED` | Staff/Manager | Parking sessions, newest entry first (default `OPEN`) |
| GET | `/api/access-logs?limit=` | Manager | Access log, newest first (`limit` 1-500, default 200) |
| GET | `/api/payments?from=&to=` | Manager / Customer | Manager: all confirmed payments in the range; Customer: own parking history |

## Demo walkthrough

Use separate browsers/profiles per role so you can watch live updates.

1. **Customer signs up** (choosing a group), adds a motorbike, sees its QR code,
   and views live availability (`/register` → `/customer/vehicles` → `/customer`).
2. **Customer reserves Zone A** (motorbike) for later today → the free count
   drops live in the staff browser.
3. **Staff checks in the reserved vehicle by QR** (`/staff/entry`, paste the QR
   code) → the reservation becomes **FULFILLED** and a session opens.
4. **Staff checks in a walk-in car by plate** (Guest) in Zone C.
5. **Staff checks out the motorbike** (`/staff/exit`) → fee is shown → confirm
   the simulated payment → the customer sees it in `/customer/history`.
6. **Exceptions EX-01..EX-05** are demonstrated via the manager simulator
   (`/manager/simulator`); EX-02 (plate mismatch) and EX-03 (lost card) are
   resolved on `/staff/exit` using the returned instructions.
7. **Manager edits tariff and capacity**, suspends the lot (status badge turns
   to suspended and entries raise EX-05 / `LOT_SUSPENDED`), then reactivates it
   (`/manager/tariffs`, `/manager/lots`).
8. **Manager runs the simulator** (≥100 live events + several days of history)
   and opens `/manager/reports` with a date range.
9. **Manager views the access log** (`/manager/access-log`, showing LOGIN /
   LOGIN_FAILED / ACCESS_DENIED / VIEW_FULL_PLATE / PURGE entries; a wrong-role
   page visit is logged once by the section layout, then lands on the read-only `/denied` page) and runs a purge, which masks old plate rows.
10. **Language toggle VI ↔ EN** works on every page (verified in-browser across
    all customer, staff, manager and auth pages); the layout fits a 375px-wide
    viewport with no horizontal overflow.
