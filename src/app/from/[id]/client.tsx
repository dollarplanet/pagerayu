"use client";
import InvitationProvider from "@/template/provider/invitation-provider";
import dynamic from "next/dynamic";
import {FullInvitation} from "./get-full-invitation";
import {useForm} from "react-hook-form";
import {Button} from "@chakra-ui/react";
import {FloatingActionButton} from "@/components/floating-action-button";

const Aurora = dynamic(() => import("@/template/aurora/aurora"));
const AuroraCover = dynamic(() => import("@/template/aurora/aurora-cover"));

export default function({url, data}: {url: string, data: FullInvitation}) {
  const forms = useForm();

  const handle = (data: any) => {
    console.log(data);
  };

  return (
    <form id={url} onSubmit={forms.handleSubmit(handle)}>
      <InvitationProvider Cover={() => {
        return <>
          {(data?.themeId == 1) && <AuroraCover />}
        </>;
      }}>
        {(data?.themeId == 1) && <Aurora content={data} forms={forms}/>}
      </InvitationProvider>

      {forms.formState.isDirty && <FloatingActionButton>
        <Button type="submit" form={url}>Simpan</Button>
      </FloatingActionButton>}
    </form>
  );
}