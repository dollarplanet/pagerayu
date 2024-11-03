import {redirect} from 'next/navigation';
import {currentSession} from '@/helpers/current-session';
import {STATUS} from "@/helpers/status";
import {prismaServer} from "@/helpers/db";
import {Client} from "./client";
import {isForbidden} from "@/helpers/is-forbidden";
import {Forbidden} from "@/components/forbidden";

export default async function Page() {
  const session = await currentSession();

  if(!session) {
    redirect("/");
  }

  if (await isForbidden(session.role, "CHECKOUT_VIEW")) {
    return <Forbidden />;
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
        lt: STATUS.PAID,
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
      <Client hasVoucher={voucher > 0} data={data}/>
    </div>
  );
}