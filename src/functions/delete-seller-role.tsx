import {deleteSellerRoleFire} from "@/helpers/firebase-setting";

export async function deleteSellerRole(data: any) {
  return await deleteSellerRoleFire(data);
}
