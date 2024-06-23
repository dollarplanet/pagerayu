"use client";
import InvitationProvider from "@/template/provider/invitation-provider";
import dynamic from "next/dynamic";
import {FullInvitation} from "./get-full-invitation";

const Aurora = dynamic(() => import("@/template/aurora/aurora"));
const AuroraCover = dynamic(() => import("@/template/aurora/aurora-cover"));

export default function({url, data}: {url: string, data: FullInvitation}) {
  return (
    <InvitationProvider Cover={() => {
      return <>
        {(data?.themeId == 1) && <AuroraCover />}
      </>;
    }}>
      {(data?.themeId == 1) && <Aurora data={data} url={url} />}
    </InvitationProvider>
  );
}