import {createInvitationFire} from "@/helpers/firebase_setting";

export async function createInvitation(data: any) {
  return await createInvitationFire(data);
}
