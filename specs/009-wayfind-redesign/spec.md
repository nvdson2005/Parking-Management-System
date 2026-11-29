# Feature specification for Wayfind redesign

## User scenarios

- A visitor signs in or registers and can recover from a denied page.
- A customer reads live availability, registers a vehicle, books and manages a reservation, and reviews parking history.
- A gate operator records entry and exit, looks up a vehicle or ticket, and reviews sessions and their details.
- A manager navigates the administrative areas to inspect and operate lots, tariffs, accounts, payments, reports, simulation, and the access log.

## Functional requirements

- FR-001. Cover the 21 rendered pages with separate Stitch designs. Keep the role-aware root redirect.
- FR-002. Apply Wayfind to the existing routes and preserve their content, form actions, access checks, and both supported languages.
- FR-003. Expose role destinations through a keyboard accessible top bar or manager rail with a mobile menu and a visible current location.
- FR-004. Record a TypeScript Playwright browser demo with 1–1.5 seconds between visible steps, a screenshot of each rendered page, and a recording of the journey.
- FR-005. Use isolated seeded data for the demo and leave existing data intact.

## Acceptance

Verify 21 screenshot paths against the route inventory. Verify each corresponding Stitch screen. Run the demo, lint, tests, and build. Check the redesigned shell at desktop and mobile widths.

## Staff session history follow-up

Staff can switch between open and closed sessions. Closed plates remain masked
in the list and detail. The demo shows both views for a vehicle it checks out.
