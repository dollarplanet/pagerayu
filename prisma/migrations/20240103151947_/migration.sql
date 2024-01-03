/*
  Warnings:

  - Made the column `expired_at` on table `invitation` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "invitation" ALTER COLUMN "expired_at" SET NOT NULL,
ALTER COLUMN "expired_at" SET DEFAULT CURRENT_TIMESTAMP;
