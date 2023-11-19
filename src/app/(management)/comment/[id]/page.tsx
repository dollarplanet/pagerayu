"use client";

import {useClaims} from "@/auths/claims_hook";
import FullScreenMessage from "@/components/full_screen_message";
import {useUser} from "@/auths/auth_hook";
import dynamic from "next/dynamic";

type Props = {
  params: any;
};

const CommentContentComponent = dynamic(function() {
  return import("./comment_content");
});

export default function CommentPage(props: Props) {
  const claims = useClaims();
  const user = useUser();

  if (claims == undefined || user == undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  if (!claims?.seller) {
    return <FullScreenMessage messageType="warning">Anda bukan seller</FullScreenMessage>;
  }

  return <CommentContentComponent url={props.params.id} uid={user.uid} />;
}
