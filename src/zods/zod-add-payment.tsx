import {z} from "zod";

const schema = {
  account_number: z.string().min(1, "Silakan isi nomor rekening atau E-Wallet"),
  account_name: z.string().min(1, "Silakan isi nama pemilik"),
  payment_id: z.number({
    required_error: "Silakan pilih provider",
    invalid_type_error: "Silakan pilih provider",
  }),
};

export const zodAddPaymentForm = z.object(schema);

export const zodAddPayment = z.object({
  inv_id: z.number(),
  ...schema,
});