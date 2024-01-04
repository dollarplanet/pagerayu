-- AlterTable
CREATE SEQUENCE event_active_id_seq;
ALTER TABLE "event_active" ALTER COLUMN "id" SET DEFAULT nextval('event_active_id_seq');
ALTER SEQUENCE event_active_id_seq OWNED BY "event_active"."id";
