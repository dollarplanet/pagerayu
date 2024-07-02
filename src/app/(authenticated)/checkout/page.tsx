import {redirect} from 'next/navigation';
import currentSession from '@/current-session';
import PageTitle from '@/components/page-title';
import {invitationCardDecoration, money} from "@/helpers/utils";
import {STATUS} from "@/helpers/status";
import Badge from "@/components/badge";
import {BiAddToQueue, BiSend, BiSolidCheckCircle, BiSolidPurchaseTag} from "react-icons/bi";
import FormButton from "@/components/form-button";
import checkoutAction from "@/app/(authenticated)/checkout/checkout-action";
import {prismaServer} from "@/helpers/db";
import {FloatingActionButton} from "@/components/floating-action-button";
import {EmptyData} from "@/components/empty-data";
import Link from "next/link";
import Button from "@/components/button";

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
    <>
      <PageTitle className="!p-4 !pb-0 !pt-16 md:!pt-4">Bayar Undangan</PageTitle>

      {(data.length === 0) && <div className="p-4 flex flex-col items-center gap-12">
        <EmptyData />
        <Link prefetch={false} href="/katalog">
          <Button className='flex gap-2 items-center'>
            <BiAddToQueue />
            Buat Undangan
          </Button>
        </Link>
      </div>}

      <form action={checkoutAction} className="flex flex-col items-stretch pb-16 gap-2">
        {(voucher > 0) && (data.length > 0) && <label htmlFor="#voucher-check" className="cursor-pointer mb-4 sticky top-12 md:top-0 w-full p-4 bg-gradient-to-l from-orange-500 via-yellow-300 to-yellow-400">
          {(voucher > 0) && (data.length > 0) && <input id="#voucher-check" type="checkbox" name="#voucher" className="peer hidden" defaultChecked={searchParams.voucher == "on"} />}

          <BiSolidCheckCircle className="peer-checked:right-2 -right-8 transition-all absolute top-2 text-yellow-200" size="2rem" />

          <div className="flex gap-2">
            <h2 className="font-bold text-lg">Voucher Undangan Gratis</h2>
            <div className="animate__animated animate__tada animate__slow animate__infinite">🎉</div>
          </div>
          <p className="peer-checked:hidden text-xs italic">Klik untuk menggunakan voucher</p>
          <p className="hidden peer-checked:block text-xs italic">Voucher ini akan digunakan untuk 1 undangan</p>
        </label>}

        {data.map((val) => {
          const timeDiff = val.expiredAt.getTime() - (new Date()).getTime();
          const dayLeft = Math.ceil(timeDiff / 86400000);

          const {decorationBg} = invitationCardDecoration(val.status);

          return (
            <label htmlFor={`check-${val.url}`} key={val.url} className="mx-4 rounded overflow-hidden shadow flex py-3 px-4 gap-2">
              <input type="checkbox" name={val.url} className="peer hidden" id={`check-${val.url}`} />
              {/* INDEX */}
              <div className="flex-col hidden peer-checked:flex items-center justify-center">
                <BiSolidCheckCircle color="green" size="2rem" />
              </div>
              <div className={`w-[1px] md:w-0.5 h-auto rounded ${decorationBg}`} />
              {/* CONTENT */}
              <div className="flex flex-col gap-1 flex-1">
                {/* UPPER */}
                <div className='flex flex-1 gap-2 items-center'>
                  <span className='font-bold'>{val.man} & {val.woman}</span>
                  {(((val.status == STATUS.WAITPAYMENT) && (dayLeft < 1)) || (val.status == STATUS.UNPAIDEXPIRED)) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
                </div>
                {/* FOOTER */}
                <div className="flex flex-col md:flex-row items-start md:items-end gap-1 justify-between">
                  <p className="text-xs">pagerayu.com/inv/{val.themeUrl.split("/")[0]}/<span className='text-sm font-bold text-teal-600'>{val.url}</span></p>
                  <div className="flex justify-start">
                    <BiSolidPurchaseTag color="orange" />
                    <p className="font-semibold text-[0.8rem]">{money(val.tag)}</p>
                  </div>
                </div>
              </div>
            </label>

          );
        })}
        <FloatingActionButton>
          <FormButton>
            Bayar
            <BiSend />
          </FormButton>
        </FloatingActionButton>
      </form>
    </>
  );
}