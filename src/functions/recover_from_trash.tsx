import {recoverFromTrashFire} from "@/helpers/firebase_setting";

export async function recoverFromTrash(data: any) {
  return await recoverFromTrashFire(data);
}
