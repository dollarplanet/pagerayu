import * as bot from "valibot";

const schema = {
  email: bot.pipe(
    bot.string(),
    bot.email("Email tidak sesuai"),
    bot.nonEmpty("Harap isi email calon reseller"),
  ),
};

export const addSellerSchema = bot.strictObject(schema);
