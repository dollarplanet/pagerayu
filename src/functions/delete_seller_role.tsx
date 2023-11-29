import {deleteSellerRoleFire} from "@/helpers/firebase_setting";

export async function deleteSellerRole(data: any) {
  return await deleteSellerRoleFire(data);
}
