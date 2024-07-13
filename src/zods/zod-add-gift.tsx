import {z} from "zod";

const schema = {
  accountName: z.string().min(1, "Silakan isi nama anda"),
  accountNumber: z.string({required_error: "Silakan isi ucapan"}).min(1, "Silakan isi ucapan"),
  paymentId: z.number(),
};

export const zodAddGiftForm = z.object(schema);

export const zodAddGift = z.object({
  themeUrl: z.string().min(1, "Silakan isi url"),
  ...schema,
});