import {Suspense} from "react";
import DataLoad from "./data-load";
import {Fallback} from "./fallback";

export default async function Page({searchParams}: any) {
  return (
    <div className="p-4">
      <Suspense fallback={<Fallback />}>
        <DataLoad query={(await searchParams).query}/>
      </Suspense>
    </div>
  );
}