"use client";

import {useClaims} from "@/auths/claims_hook";
import FullScreenMessage from "@/components/full_screen_message";
import dynamic from "next/dynamic";

const InvitationContentComponent = dynamic(function() {
  return import("./invitation_content");
});

export default function InvitationPage(): JSX.Element {
  const claims = useClaims();

  if (claims?.seller) {
    return <InvitationContentComponent />;
  }

  if (claims == undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  return <FullScreenMessage messageType="warning">Anda bukan seller</FullScreenMessage>;
}
