"use client";

import {usePublicInvitationDocument} from "@/repositories/invitation_repo";
import FullScreenMessage from "@/components/full_screen_message/full_screen_message";
import dynamic from "next/dynamic";

type Props = {
  params: any;
};

const LuxuryMoment = dynamic(function() {
  return import("@/invitations/luxury_moment/luxury_moment");
}, {ssr: false});

export default function FromIdPage(props: Props) {
  const data = usePublicInvitationDocument(props.params.id);

  function Content() {
    switch (data?.theme) {
      case "luxury_moment": return <LuxuryMoment data={data} id={props.params.id} />;
      default: return (
        <div className="flex justify-center items-center">
          <FullScreenMessage messageType="warning">Undangan ini tidak valid</FullScreenMessage>
        </div>
      );
    }
  }

  if (data) {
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
