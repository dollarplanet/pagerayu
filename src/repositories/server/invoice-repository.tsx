import {prismaServer} from "@/helpers/db";

type InvoiceData = {
  items: any,
  creator: string,
  customer: string,
  external_id: string,
  invoice_id?: string,
  price: number | bigint | null | undefined,
  url: string,
  expired_at: Date,
};

export async function saveInvoice(data: InvoiceData) {
  return await prismaServer.invoice_pending.create({
    data: {
      creator: data.creator,
      customer: data.customer,
      external_id: data.external_id,
      invoice_id: data.invoice_id,
      items: data.items,
      price: data.price,
      url: data.url,
      expired_at: data.expired_at,
    },
  });
}

export async function deleteInvoice(creator: string, reason?: string) {
  await prismaServer.$transaction(async (tr) => {
    const res = await tr.invoice_pending.delete({
      where: {
        creator: creator,
      },
    });

    await tr.invoice_fail.create({
      data: {
        customer: res.customer,
        creator: res.creator,
        expired_at: res.expired_at,
        external_id: res.external_id,
        invoice_id: res.invoice_id,
        items: res.items as any,
        price: res.price,
        url: res.url,
        reason: reason ?? "Pembuatan invoice baru",
      }
    });
  });
}

export async function deleteInvoiceById(invoiceId: string, reason?: string) {
  await prismaServer.$transaction(async (tr) => {
    const res = await tr.invoice_pending.delete({
      where: {
        invoice_id: invoiceId,
      }
    });

    await tr.invoice_fail.create({
      data: {
        customer: res.customer,
        creator: res.creator,
        expired_at: res.expired_at,
        external_id: res.external_id,
        invoice_id: res.invoice_id,
        items: res.items as any,
        price: res.price,
        url: res.url,
        reason: reason ?? "Kadaluarsa",
      }
    });
  });
}

export async function getInvoiceId(creator: string) {
  const res = await prismaServer.invoice_pending.findMany({
    select: {
      invoice_id: true
    },
    where: {
      creator: creator,
    }
  });

  return res;
}

export async function getInvoiceById(invoiceId: string) {
  const res = await prismaServer.invoice_pending.findFirst({
    select: {
      items: true
    },
    where: {
      invoice_id: invoiceId,
    }
  });

  return res;
}

type PaidProps = {
  items: any,
  invoiceId: string,
  method: string,
  paidAt: Date,
  amount: number,
  channel: string,
};

export async function paidInvitationAtOnce(props: PaidProps) {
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
