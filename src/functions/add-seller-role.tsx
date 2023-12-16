import {addSellerRoleFire} from "@/helpers/firebase-setting";

export async function addSellerRole(data: any) {
  return await addSellerRoleFire(data);
}
