# Manager data reset

Approved on 2026-12-06. Managers can clean up after a simulator run from Manager → Simulator. Three confirmed actions clear parking activity, parking activity plus ownerless vehicles, or notifications. The scope includes operational records in the selected group because the existing schema cannot reliably identify simulator output. Accounts, registered vehicles, parking configuration, tariffs, and access logs are retained.

Delete payments and events before sessions, sessions before reservations, and reservations before ownerless vehicles. Execute each reset atomically, exclude concurrent simulator runs, and publish updated availability after a parking activity reset commits. Verify role enforcement, group boundaries, and repeatability with the test database.
