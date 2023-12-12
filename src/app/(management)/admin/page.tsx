"use client";

import FullScreenMessage from "@/components/full_screen_message";
import {useMetadata} from "@/helpers/auth_helper";
import {AuthError} from "@supabase/supabase-js";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const ContentComponent = dynamic(function() {
  return import("./admin_content");
});

export default function AdminPage(): JSX.Element {
  const metadata = useMetadata();

  if (metadata == undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  } else if (metadata instanceof AuthError) {
    return redirect("/signin");
  } else if (metadata.role === "admin" || metadata.role === "owner") {
    return <ContentComponent />;
  } else {
    return <FullScreenMessage messageType="warning">Anda bukan admin</FullScreenMessage>;
  }
}
