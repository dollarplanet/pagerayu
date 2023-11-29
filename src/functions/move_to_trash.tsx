import {moveToTrashFire} from "@/helpers/firebase_setting";

export async function moveToTrash(data: any) {
  return await moveToTrashFire(data);
}
