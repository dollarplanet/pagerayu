"use client";

import {notFound, redirect} from "next/navigation";
import {ErrorData} from "@/models/common_model";
import {usePublicInvitationDocument} from "@/repositories/client_invitation_repo";
import FullScreenMessage from "@/components/full_screen_message";
import dynamic from "next/dynamic";
import {RedirectType} from "next/dist/client/components/redirect";
import {useEffect} from "react";

type Props = {
  params: any;
};

const LuxuryMoment = dynamic(function() {
  return import("@/components/invitations/luxury_moment");
}, {ssr: false});

export default function FromIdPage(props: Props) {
  const invitationData = usePublicInvitationDocument(props.params.id);

  if (invitationData instanceof ErrorData) notFound();

  useEffect(function() {
    if (!window.location.href.includes("#section-0")) {
      redirect("#section-0", RedirectType.replace);
    }
  }, []);

  function Content() {
    switch (invitationData.theme) {
      case "luxury_moment": return <LuxuryMoment data={invitationData} id={props.params.id} />;
      default: return (
        <div className="flex justify-center items-center">
          <FullScreenMessage messageType="warning">Undangan ini tidak valid</FullScreenMessage>
        </div>
      );
    }
  }

  if (invitationData) {
    return (
      <div className="w-full h-[100dvh] ">
        <Content />
      </div>
    );
  }

  return (
    <div className="w-full h-[100dvh] flex justify-center items-center">
      <FullScreenMessage messageType="invitation"></FullScreenMessage>
    </div>
  );
}
