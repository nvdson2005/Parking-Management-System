-- Registration and account creation require these roles in every environment.
INSERT INTO "roles" ("code") VALUES ('CUSTOMER'), ('STAFF'), ('MANAGER')
ON CONFLICT ("code") DO NOTHING;
