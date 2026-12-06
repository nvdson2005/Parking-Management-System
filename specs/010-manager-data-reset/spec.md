# Manager data reset

## User story

After a simulation, a manager can clear a selected data group from Manager → Simulator without shell access.

## Requirements

- FR-01. Offer three bilingual actions with explicit confirmation and success or failure feedback.
- FR-02. Parking activity clears all sessions including open sessions, events, payments, and reservations. The guest vehicle option also clears all ownerless vehicles. Notifications can be cleared independently.
- FR-03. Preserve accounts, registered vehicles, parking configuration, tariffs, and access logs.
- FR-04. Only authenticated managers may execute resets. Invalid groups are rejected.
- FR-05. Resets are atomic, repeatable, and mutually exclusive with simulation. Parking activity resets refresh live availability.

## Clarification

The manager approved clearing all matching records, including ordinary operational records, on 2026-12-06.
