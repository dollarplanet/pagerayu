import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("./modal"));

export default async function({searchParams}: any) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/");
  }

  let message = "Undangan ";

  try {
    const mes = await prismaServer.successMessage.findUniqueOrThrow({
      where: {
        creator: session.id,
      },
      select: {
        message: true,
      }
    });

    if(searchParams.voucher != "on") {
      await prismaServer.successMessage.delete({
        where: {
          creator: session.id,
        }
      });
    }

    message += mes.message;
    message += " Berhasil diaktifkan.";
  } catch {
    redirect("/invitation");
  }

  return (
    <Modal message={message} />
  );
}