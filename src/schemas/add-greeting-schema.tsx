import * as bot from "valibot";

const schema = {
  writer: bot.pipe(
    bot.string(),
    bot.nonEmpty("Silahkan isi nama anda"),
  ),
  description: bot.pipe(
    bot.string(),
    bot.nonEmpty("Silahkan isi ucapan"),
  ),
  present: bot.optional(bot.boolean(), false),
};

export const addGreetingFormSchema = bot.object(schema);

export const addGreetingSchema = bot.object({
  url: bot.pipe(
    bot.string(),
    bot.nonEmpty("Silahkan isi url"),
  ),
  themeUrl: bot.pipe(
    bot.string(),
    bot.nonEmpty("Silahkan isi tema"),
  ),
  ...schema,
});