# Smart Parking Wayfind redesign

Approved on November 28, 2026. The redesign makes the existing Smart Parking workflows easier to find, scan, and operate in Vietnamese and English.

Use the Hallmark Wayfind platform palette: cool gray surfaces, ink borders, cobalt for active navigation and primary actions, and amber figures on the dark occupancy board. Use a compact top navigation for customers and staff. Managers have a dedicated navigation rail that collapses to a menu on small screens. Maintain clear keyboard focus, readable forms and tables, and existing loading, empty, error, and success states.

| Area | Screens |
| --- | --- |
| Public | Sign in, register, access denied |
| Customer | Home and occupancy, vehicles, reservations, parking history |
| Staff | Home, entry, exit, lookup, sessions, session detail |
| Manager | Home, lots, tariffs, accounts, payments, reports, simulator, access log |

The root redirects to sign-in or a role home. Session details open from the sessions list. Managers can open the staff workspace. Preserve all existing roles, routes, form wiring, actions, and translated content. Use seeded examples for Stitch and demo captures.

Design each rendered page in the existing Stitch project before adapting the designs to the shared shell, styles, UI primitives, and page components. Verify the result using a TypeScript Playwright demo against a dedicated local database. Pace visible steps by about 1–1.5 seconds and save a recording and a screenshot per rendered route. Use the existing tests and the production build to verify compatibility.

## Staff session history follow-up

Keep the Staff sessions page on open sessions by default. Add a Closed view on
the same page using the existing status filter and role-aware plate masking.
Link to session details and return to the corresponding list. The recorded
Staff flow closes a vehicle, opens Closed sessions, and shows the masked plate
in the list and detail.
