"use client";

import {useClaims} from "@/auths/claims_hook";
import FullScreenMessage from "@/components/full_screen_message";
import dynamic from "next/dynamic";

const TrashContentComponent = dynamic(function() {
  return import("./trash_content");
});

export default function TrashPage(): JSX.Element {
  const claims = useClaims();

  if (claims?.seller) {
    return <TrashContentComponent />;
  }

  if (claims == undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  return <FullScreenMessage messageType="warning">Anda bukan seller</FullScreenMessage>;
}
