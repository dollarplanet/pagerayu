/*
  Warnings:

  - A unique constraint covering the columns `[invoice_id]` on the table `invoice_pending` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "pending_transaction_invoice_id_key" ON "invoice_pending"("invoice_id");
