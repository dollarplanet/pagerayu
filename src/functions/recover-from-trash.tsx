import {recoverFromTrashFire} from "@/helpers/firebase-setting";

export async function recoverFromTrash(data: any) {
  return await recoverFromTrashFire(data);
}
