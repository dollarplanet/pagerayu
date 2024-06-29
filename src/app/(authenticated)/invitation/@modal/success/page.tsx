import getTransactionAction from "./get-transaction-action";
import currentSession from "@/current-session";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("./modal"));

export default async function({searchParams}: any) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  if (!searchParams.invoice) {
    return redirect("/invitation");
  }

  const data = await getTransactionAction(searchParams.invoice);

  return (
    <Modal data={data} voucher={searchParams.voucher} />
  );
}