import * as bot from "valibot";

const schema = {
  key: bot.pipe(
    bot.string(),
    bot.nonEmpty("Harap isi kata kunci"),
  ),
};

export const deleteForeverFormSchema = bot.strictObject(schema);