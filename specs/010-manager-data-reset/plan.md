# Manager data reset implementation

Use the existing manager page, simulator API, request validation, role guard, and simulator exclusion. Add a reset service using the shared mutation lock and one Prisma transaction. Delete child records before their parents. Publish availability after a parking reset. No schema change is required.

Add route integration tests against the test database for roles, invalid input, simulator exclusion, and related records. Run the full test suite, lint, build, and CodeGraph sync. Work on the main checkout. The approved design is recorded in docs/superpowers/specs/2026-12-06-manager-data-reset-design.md.
