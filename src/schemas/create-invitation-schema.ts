import { Timezone } from "@prisma/client";
import * as bot from "valibot";

const schema = {
  man: bot.pipe(
    bot.string(),
    bot.nonEmpty("Silakan isi nama lengkap pria"),
  ),
  woman: bot.pipe(
    bot.string(),
    bot.nonEmpty("Silakan isi nama lengkap wanita"),
  ),
  password: bot.pipe(
    bot.string(),
    bot.trim(),
    bot.nonEmpty("Silakan isi password"),
  ),
  url: bot.pipe(
    bot.string(),
    bot.trim(),
    bot.nonEmpty("Silakan isi URL"),
    bot.toLowerCase(),
    bot.regex(new RegExp(/^[a-zA-Z0-9-]+$/), "Hanya boleh mengandung huruf, angka, dan tanda pemisah (-)"),
  ),
};

export const createInvitationFormSchema = bot.strictObject(schema);
export const createInvitationSchema = bot.strictObject({
  theme: bot.pipe(
    bot.number(),
    bot.minValue(1, "Data tidak valid"),
  ),
  timezone: bot.enum(Timezone),
  ...schema,
});