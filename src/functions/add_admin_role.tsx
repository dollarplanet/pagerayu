import {addAdminRoleFire} from "@/helpers/firebase_setting";

export async function addAdminRole(data: any) {
  return await addAdminRoleFire(data);
}
