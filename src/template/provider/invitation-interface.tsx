import {FullInvitation} from "@/app/from/[id]/get-full-invitation";
import {UseFormReturn} from "react-hook-form";

export interface InvitationProps {
  content: FullInvitation,
  forms?: UseFormReturn,
}