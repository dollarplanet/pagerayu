import {z} from "zod";

const schema = {
  accountNumber: z.string().min(1, "Silakan isi nomor rekening atau E-Wallet"),
  accountName: z.string().min(1, "Silakan isi nama pemilik"),
  paymentId: z.number({
    required_error: "Silakan pilih provider",
    invalid_type_error: "Silakan pilih provider",
  }),
};

export const zodAddPaymentForm = z.object(schema);

export const zodAddPayment = z.object({
  invId: z.number(),
  ...schema,
});