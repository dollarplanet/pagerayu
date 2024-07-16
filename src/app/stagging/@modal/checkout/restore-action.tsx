"use server";
import {invoiceClient} from "@/helpers/xendit";
import {redirect} from "next/navigation";

type Props = {
  theme: string,
  man: string,
  woman: string,
  hp: string,
}

export default async function(props: Props) {
  const xenditInv = await invoiceClient.createInvoice({
    data: {
      externalId: Date.now().toString(),
      successRedirectUrl: "https://pagerayu.com/stagging/success",
      failureRedirectUrl: process.env.XENDIT_FAILURE_REDIRECT,
      amount: 70000,
      currency: "IDR",
      customer: {
        id: props.man,
        givenNames: props.man,
      },
      items: [{
        name: props.theme,
        price: 70000,
        quantity: 1,
      }],
      shouldSendEmail: true,
    }
  });

  redirect(xenditInv.invoiceUrl);
}