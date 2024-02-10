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
    const deleted = await tr.invoice_pending.delete({
      where: {
        invoice_id: props.invoiceId,
      }
    });

    await tr.invoice_success.create({
      data: {
        items: deleted.items as any,
        price: deleted.price,
        expired_at: deleted.expired_at,
        paid_at: props.paidAt,
        method: props.method,
        creator: deleted.creator,
        external_id: deleted.external_id,
        url: deleted.url,
        invoice_id: deleted.invoice_id,
        customer: deleted.customer,
        paid_amount: props.amount,
        channel: props.channel,
      }
    });

    // select user role
    const role = await tr.$queryRaw<{raw_app_metadata: any}[]>`
      select raw_app_metadata from auth.users
      where concat(id, '') = ${deleted.creator}
    `;

    // if seller
    if((role.length > 0) && (role[0].raw_app_metadata.role === "seller")) {
      // select current active event 
      const events = await tr.event_active.findMany({
        select: {
          id: true,
          challenge: true,
          challenge_remain: true,
        },
        where: {
          seller: deleted.creator,
        }
      });

      if(events.length > 0) {
        // check challenge remain
        const remain = events[0].challenge_remain - props.items.length;

        if(remain <= 0) {
          // save event into disable
          const disabledEvent = await tr.event_disable.create({
            data: {
              seller: deleted.creator,
              challenge: events[0].challenge,
              is_success: true,
            }
          });

          // create new voucher
          await tr.voucher_active.upsert({
            where: {
              seller: deleted.creator,
            },
            create: {
              seller: deleted.creator,
              event_id: disabledEvent.id,
            },
            update: {}
          });

          // delete active event
          await tr.event_active.delete({
            where: {
              id: events[0].id,
            },
          });
        } else {
          // update challenge remain
          await tr.event_active.update({
            data: {
              challenge_remain: remain,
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