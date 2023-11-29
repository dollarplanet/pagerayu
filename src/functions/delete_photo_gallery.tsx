import {deletePhotoGalleryFire} from "@/helpers/firebase_setting";

export async function deletePhotoGallery(data: any) {
  return await deletePhotoGalleryFire(data);
}
