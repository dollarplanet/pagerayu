"use client";

import {notFound} from "next/navigation";
import {ErrorData} from "@/models/common_model";
import {usePublicInvitationDocument} from "@/repositories/client_invitation_repo";
import FullScreenMessage from "@/components/full_screen_message/full_screen_message";
import dynamic from "next/dynamic";

type Props = {
  params: any;
};

const LuxuryMoment = dynamic(function() {
  return import("@/components/invitations/luxury_moment");
}, {ssr: false});

export default function FromIdPage(props: Props) {
  const invitationData = usePublicInvitationDocument(props.params.id);

  if (invitationData instanceof ErrorData) notFound();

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
