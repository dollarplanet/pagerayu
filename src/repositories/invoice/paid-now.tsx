import {prismaServer} from "@/helpers/db";

type PaidProps = {
  items: any,
  invoiceId: string,
  method: string,
  paidAt: Date,
  amount: number,
  channel: string,
};

/**
 * Ubah status invoice jadi paid dan lakukan beberapa aftermath
 */
export default async function(props: PaidProps) {
  await prismaServer.$transaction(async (tr) => {
    // update invitation status
    for(const item of props.items) {
      await tr.invitation.update({
        data: {
          status: 20,
        },
        where: {
          url: item.referenceId,
        }
      });
    }

    // delete invoice from pending table
    const deleted = await tr.invoicePending.delete({
      where: {
        invoiceId: props.invoiceId,
      }
    });

    await tr.invoiceSuccess.create({
      data: {
        items: deleted.items as any,
        price: deleted.price,
        expiredAt: deleted.expiredAt,
        paidAt: props.paidAt,
        method: props.method,
        creator: deleted.creator,
        externalId: deleted.externalId,
        url: deleted.url,
        invoiceId: deleted.invoiceId,
        customer: deleted.customer,
        paidAmount: props.amount,
        channel: props.channel,
      }
    });

    // select user role
    const role = (await tr.user.findFirstOrThrow({
      select: {
        role: true,
      },
      where: {
        email: deleted.creator,
      }
    })).role;

    // if seller
    if((role.length > 0) && (role === "seller")) {
      // select current active event 
      const events = await tr.eventActive.findMany({
        select: {
          id: true,
          challenge: true,
          challengeRemain: true,
        },
        where: {
          seller: deleted.creator,
        }
      });

      if(events.length > 0) {
        // check challenge remain
        const remain = events[0].challengeRemain - props.items.length;

        if(remain <= 0) {
          // save event into disable
          const disabledEvent = await tr.eventDisable.create({
            data: {
              seller: deleted.creator,
              challenge: events[0].challenge,
              isSuccess: true,
            }
          });

          // create new voucher
          await tr.voucherActive.upsert({
            where: {
              seller: deleted.creator,
            },
            create: {
              seller: deleted.creator,
              eventId: disabledEvent.id,
            },
            update: {}
          });

          // delete active event
          await tr.eventActive.delete({
            where: {
              id: events[0].id,
            },
          });
        } else {
          // update challenge remain
          await tr.eventActive.update({
            data: {
              challengeRemain: remain,
            },
            where: {
              seller: deleted.creator,
            }
          });
        }
      }
    }
  });
}