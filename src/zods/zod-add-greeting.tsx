import {z} from "zod";

const schema = {
  writer: z.string().min(1, "Silakan isi nama anda"),
  description: z.string({required_error: "Silakan isi ucapan"}).min(1, "Silakan isi ucapan"),
  present: z.boolean(),
};

export const zodAddGreetingForm = z.object(schema);

export const zodAddGreeting = z.object({
  url: z.string().min(1, "Silakan isi url"),
  themeUrl: z.string().min(1, "Silakan isi url"),
  ...schema,
});