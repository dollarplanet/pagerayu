import {prismaServer} from "@/helpers/db";
import getPayment from "./get-payment";

/**
 * Ambil data initial undangan untuk modif
 */
export default async function(id: number) {
  const res = await prismaServer.invitation.findFirstOrThrow({
    include: {
      invitationDetail: true,
      invitationGift: {
        include: {
          payment: true,
        },
      },
      invitationStory: true,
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
    ...res.invitationDetail[0],
  };
  const gift = res.invitationGift;
  const story = res.invitationStory;

  return {
    detail: detail,
    gift: gift,
    story: story,
    payment: payment,
  };
}