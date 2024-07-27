import {redirect} from 'next/navigation';
import currentSession from '@/current-session';
import {STATUS} from "@/helpers/status";
import {prismaServer} from "@/helpers/db";
import Client from "./client";

export default async function({searchParams}: any) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  if(!session || !["seller", "consumer"].includes(session.role)) {
    throw new Error();
  }

  const data = await prismaServer.invitation.findMany({
    select: {
      man: true,
      woman: true,
      id: true,
      url: true,
      tag: true,
      status: true,
      expiredAt: true,
    },
    where: {
      creator: (await prismaServer.user.findUniqueOrThrow({where: {email: session.email}, select: {id: true}})).id,
      status: {
        lte: STATUS.UNPAIDEXPIRED,
        gte: STATUS.UNPAID,
      },
      trashedAt: null,
    },
    orderBy: [
      {
        status: "asc",
      },
      {
        createdAt: "desc",
      }
    ],
  });

  const voucher = await prismaServer.voucherActive.count({
    where: {
      seller: session.id,
    }
  });

  return (
    <div className="pt-4">
      <Client hasVoucher={voucher > 0} data={data} usingVoucher={searchParams.voucher === "on"} />
    </div>
  );
}