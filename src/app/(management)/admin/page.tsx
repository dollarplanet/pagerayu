"use client";

import {useClaims} from "@/auths/claims_hook";
import FullScreenMessage from "@/components/full_screen_message/full_screen_message";
import dynamic from "next/dynamic";

const OwnerContentComponent = dynamic(function() {
  return import("./admin_content");
});

export default function AdminPage(): JSX.Element {
  const claims = useClaims();

  if (claims?.admin) {
    return <OwnerContentComponent />;
  }

  if (claims == undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar ...</FullScreenMessage>;
  }

  return <FullScreenMessage messageType="warning">Anda bukan admin</FullScreenMessage>;
}
