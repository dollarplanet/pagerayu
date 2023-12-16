import {addAdminRoleFire} from "@/helpers/firebase-setting";

export async function addAdminRole(data: any) {
  return await addAdminRoleFire(data);
}
