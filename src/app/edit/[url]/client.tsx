"use client";
import dynamic from "next/dynamic";
import {FullInvitation} from "./get-full-invitation";
import {EditProvider} from "./edit-context";

const Aurora = dynamic(() => import("@/template/aurora"));

export default function({url, data}: {url: string, data: FullInvitation}) {
  const Invitation = () => {
    switch(data?.themeId) {
      case 1:
        return <Aurora data={data} url={url} editable />;
      default:
        return null;
    }
  };

  return (
    <EditProvider>
      <Invitation />
    </EditProvider>
  );
}