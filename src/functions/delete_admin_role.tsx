import {deleteAdminRoleFire} from "@/helpers/firebase_setting";

export async function deleteAdminRole(data: any) {
  return await deleteAdminRoleFire(data);
}
