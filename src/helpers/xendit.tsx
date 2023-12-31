import { Invoice } from "xendit-node";

export const invoiceClient = new Invoice({
  secretKey: process.env.XENDIT_SECRET ?? "",
});
