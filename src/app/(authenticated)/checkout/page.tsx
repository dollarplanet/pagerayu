import {redirect} from 'next/navigation';
import currentSession from '@/current-session';
import {STATUS} from "@/helpers/status";
import {BiAddToQueue} from "react-icons/bi";
import {prismaServer} from "@/helpers/db";
import {EmptyData} from "@/components/empty-data";
import Link from "next/link";
import Button from "@/components/button";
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
      themeUrl: true,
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
      {(data.length === 0) && <div className="p-4 flex flex-col items-center gap-12">
        <EmptyData />
        <Link prefetch={false} href="/katalog">
          <Button className='flex gap-2 items-center'>
            <BiAddToQueue />
            Buat Undangan
          </Button>
        </Link>
      </div>}

      <Client hasVoucher={voucher > 0} data={data} usingVoucher={searchParams.voucher === "on"}/>
    </div>
  );
}