import {FullInvitation} from "@/app/from/[id]/get-full-invitation";

export interface InvitationProps {
  data: FullInvitation,
  url: string,
  editable?: boolean,
}