import {FullInvitation} from "@/app/from/[id]/get-full-invitation";

export type InvitationOnSubmit = (data: {url: string, key: string, value: any}) => void;

export interface InvitationProps {
  data: FullInvitation,
  url: string,
  editable?: boolean,
}