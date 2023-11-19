"use client";

import {useClaims} from "@/auths/claims_hook";
import FullScreenMessage from "@/components/full_screen_message";
import {EditContent} from "@/app/(management)/edit/[id]/edit_content";
import {useUser} from "@/auths/auth_hook";

type Props = {
  params: any;
};

export default function EditPage(props: Props) {
  const claims = useClaims();
  const user = useUser();

  if (claims == undefined || user == undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  if (!claims?.seller) {
    return <FullScreenMessage messageType="warning">Anda bukan seller</FullScreenMessage>;
  }

  return <EditContent url={props.params.id} uid={user.uid} />;
}
