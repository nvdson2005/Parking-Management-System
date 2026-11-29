# Implementation plan

The approved [design](../../docs/superpowers/specs/2026-11-28-wayfind-redesign-design.md) defines the route inventory and visual direction.

Use Stitch as the visual reference. Map each generated screen to the corresponding App Router route. Reuse the shared role navigation model in the AppShell. Put the Wayfind tokens in the shared styles and adapt UI primitives and page composition in their owning files. Preserve field attributes, handler and API contracts, and role and language behavior.

Use a Playwright TypeScript runner at the existing e2e entry points and install a browser runner dependency if required. Seed an isolated SQLite file and exercise navigation and the main workflows via the browser. Capture after the route and its content are ready. Finish browser contexts to flush recordings. Keep generated captures outside source control.

## Constitution check

The design leaves the API, service layer, SQLite lock, SSE, auth, and fee logic boundaries intact. Verify the existing suite alongside the added browser coverage. Check English and Vietnamese and ensure the demo uses isolated data.

## Staff session history follow-up

Use the existing sessions service with the status selected on the server page.
Keep the role guard and plate presentation rules. Localize the filter and empty
state, return from detail to the matching list, and verify the flow in the demo.
