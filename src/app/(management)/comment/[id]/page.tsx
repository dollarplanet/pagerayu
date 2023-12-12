"use client";

import FullScreenMessage from "@/components/full_screen_message";
import dynamic from "next/dynamic";
import {useMetadata, useUser} from "@/helpers/auth_helper";
import {AuthError} from "@supabase/supabase-js";
import {redirect} from "next/navigation";

type Props = {
  params: any;
};

const ContentComponent = dynamic(function() {
  return import("./comment_content");
});

export default function CommentPage(props: Props) {
  const metadata = useMetadata();
  const user = useUser();
  const notAllow = (metadata instanceof AuthError) || (user instanceof AuthError);

  if (metadata == undefined || user == undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  } else if (notAllow) {
    return redirect("/signin");
  } else if (metadata.role === "seller") {
    return <ContentComponent url={props.params.id} uid={user.id} />;
  } else {
    return <FullScreenMessage messageType="warning">Anda bukan seller</FullScreenMessage>;
  }
}
