import {deleteAdminRoleFire} from "@/helpers/firebase-setting";

export async function deleteAdminRole(data: any) {
  return await deleteAdminRoleFire(data);
}
