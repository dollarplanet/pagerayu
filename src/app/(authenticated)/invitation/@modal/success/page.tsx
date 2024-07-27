import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("./modal"));

export default async function() {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  let message = "Undangan ";

  try {
    const mes = await prismaServer.successMessage.delete({
      where: {
        creator: session.id,
      }
    });

    message += mes.message;
    message += " Berhasil diaktifkan.";
  } catch {
    redirect("/invitation");
  }

  return (
    <Modal message={message} />
  );
}