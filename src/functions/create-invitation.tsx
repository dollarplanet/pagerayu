import {createInvitationFire} from "@/helpers/firebase-setting";

export async function createInvitation(data: any) {
  return await createInvitationFire(data);
}
