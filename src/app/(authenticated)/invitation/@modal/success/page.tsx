import { authenticatedRouteInterceptor } from "@/helpers/authenticated-route-interceptor";
import {prismaServer} from "@/helpers/db";
import {isForbidden} from "@/helpers/is-forbidden";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("./modal").then(mod => mod.Modal));

export default async function Page({searchParams}: any) {
  const session = await authenticatedRouteInterceptor(searchParams);

  if (((await searchParams).action === "back") && ((await searchParams).transaction_status === "pending")) {
    redirect("/invitation");
  }

  if (await isForbidden(session.role, "INVITATION_VIEW")) {
    redirect("/invitation");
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

    if((await searchParams).voucher !== "on") {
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