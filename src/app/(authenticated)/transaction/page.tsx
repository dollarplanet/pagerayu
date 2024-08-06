import {Suspense} from "react";
import DataLoad from "./data-load";
import currentSession from "@/current-session";
import {redirect} from "next/navigation";
import Fallback from "./fallback";

export default async function({searchParams}: any) {
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER"].includes(session.role)) {
    redirect("/");
  }

  return (
    <div className="p-4">
      <Suspense fallback={<Fallback />}>
        <DataLoad query={searchParams.query}/>
      </Suspense>
    </div>
  );
}