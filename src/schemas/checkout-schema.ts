import * as bot from "valibot";

export const checkoutSchema = bot.pipe(
  bot.array(bot.number()),
  bot.minLength(1),
  bot.maxLength(10),
);