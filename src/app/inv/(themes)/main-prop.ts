import {FullInvitation} from "@/app/inv/actions/get-full-invitation-action";
import {payment} from "@prisma/client";

  export type MainProps = {
    edit?: boolean;
    data: FullInvitation;
    payments?: payment[];
    guestName?: string;
  }