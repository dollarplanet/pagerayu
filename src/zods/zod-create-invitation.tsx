import {z} from "zod";

const schema = {
  man: z.string().min(1, "Silakan isi nama lengkap pria"),
  woman: z.string().min(1, "Silakan isi nama lengkap wanita"),
  password: z.string().min(6, "Silakan isi password"),
  url: z
    .string()
    .regex(new RegExp(/^[a-zA-Z0-9-]+$/), "Hanya boleh mengandung huruf, angka, dan tanda pemisah (-)")
    .min(1, "Silakan isi URL"),
};

export const zodCreateInvitationForm = z.object(schema);

export const zodCreateInvitation = z.object({
  theme: z.number(),
  ...schema,
});