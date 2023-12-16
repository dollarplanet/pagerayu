import {deletePhotoGalleryFire} from "@/helpers/firebase-setting";

export async function deletePhotoGallery(data: any) {
  return await deletePhotoGalleryFire(data);
}
