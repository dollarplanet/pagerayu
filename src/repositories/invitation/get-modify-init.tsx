import {prismaServer} from "@/helpers/db";
import getPayment from "./get-payment";

/**
 * Ambil data initial undangan untuk modif
 */
export default async function(id: number) {
  const res = await prismaServer.invitation.findFirstOrThrow({
    include: {
      invitation_detail: true,
      invitation_gift: {
        include: {
          payment: true,
        },
      },
      invitation_story: true,
    },
    where: {
      id: id,
    }
  });

  const payment = await getPayment();

  const detail = {
    invitation: {
      man: res.man,
      woman: res.woman,
      url: res.url,
    },
    ...res.invitation_detail[0],
  };
  const gift = res.invitation_gift;
  const story = res.invitation_story;

  return {
    detail: detail,
    gift: gift,
    story: story,
    payment: payment,
  };
}