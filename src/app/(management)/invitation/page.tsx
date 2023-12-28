"use client";

import FullScreenMessage from "@/components/full-screen-message";
import {useMetadata} from "@/helpers/auth-helper";
import {AuthError} from "@supabase/supabase-js";
import dynamic from "next/dynamic";

const ContentComponent = dynamic(function() {
  return import("./invitation-content");
});

export default function InvitationPage() {
  const metadata = useMetadata();

  if (metadata == undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  } else if (metadata instanceof AuthError) {
    return null;
  } else if (metadata.role === "seller") {
    return <ContentComponent />;
  } else {
    return <FullScreenMessage messageType="warning">Anda bukan seller</FullScreenMessage>;
  }
}
