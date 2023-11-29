import {addSellerRoleFire} from "@/helpers/firebase_setting";

export async function addSellerRole(data: any) {
  return await addSellerRoleFire(data);
}
