-- Vehicle registration requires these reference rows in every environment.
INSERT INTO "vehicle_types" ("code", "name_vi", "name_en")
VALUES ('MOTORBIKE', 'Xe máy', 'Motorbike'), ('CAR', 'Ô tô', 'Car')
ON CONFLICT ("code") DO NOTHING;
