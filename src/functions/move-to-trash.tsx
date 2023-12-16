import {moveToTrashFire} from "@/helpers/firebase-setting";

export async function moveToTrash(data: any) {
  return await moveToTrashFire(data);
}
