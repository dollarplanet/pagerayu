import PageTitle from "@/components/page-title";
import {Suspense} from "react";
import DataLoad from "./data-load";
import currentSession from "@/current-session";
import {redirect} from "next/navigation";
import Fallback from "./fallback";

export default async function({searchParams}: any) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  return (
    <div className="p-4">
      <PageTitle>Transaksi</PageTitle>

      <Suspense fallback={<Fallback />}>
        <DataLoad query={searchParams.query} session={session}/>
      </Suspense>
    </div>
  );
}