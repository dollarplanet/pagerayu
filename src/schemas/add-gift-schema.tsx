import * as bot from "valibot";

const schema = {
  accountName: bot.pipe(
    bot.string(),
    bot.nonEmpty("Harap isi atas nama rekening anda"),
  ),
  accountNumber: bot.pipe(
    bot.string(),
    bot.nonEmpty("Harap isi rekening anda"),
  ),
  paymentId: bot.pipe(
    bot.number(),
    bot.minValue(1, "Harap pilih provider"),
  ),
};

export const addGiftFormSchema = bot.object(schema);

export const addGiftSchema = bot.object({
  themeUrl: bot.pipe(
    bot.string(),
    bot.nonEmpty("Harap isi tema"),
  ),
  ...schema,
});