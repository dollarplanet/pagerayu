import {Suspense} from "react";
import DataLoad from "./data-load";
import {Fallback} from "./fallback";
import {isForbidden} from "@/helpers/is-forbidden";
import {Forbidden} from "@/components/forbidden";
import { currentSession } from "@/helpers/current-session";

export default async function Page({searchParams}: any) {
  const session = await currentSession();

  if (!session || await isForbidden(session.role, "TRANSACTION_VIEW")) {
    return <Forbidden />;
  }

  return (
    <div className="p-4">
      <Suspense fallback={<Fallback />}>
        <DataLoad query={(await searchParams).query}/>
      </Suspense>
    </div>
  );
}