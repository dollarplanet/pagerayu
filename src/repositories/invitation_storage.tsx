import {invitationBucket} from "@/helpers/firebase_setting";
import {uniqueNameMaker} from "@/helpers/utils";
import {GalleryPhoto} from "@/models/media";
import {deleteObject, ref, uploadBytesResumable} from "firebase/storage";

type UploadPhotoProps = {
  file: File,
  id: string,
  uid: string,
};

function uploadPhoto(props: UploadPhotoProps & {name: string}) {
  const storageRef = ref(invitationBucket, `${props.id}/${props.name}.jpg`);
  return uploadBytesResumable(storageRef, props.file, {
    customMetadata: {
      seller: props.uid,
    },
  });
}

export function uploadManPhoto(props: UploadPhotoProps) {
  return uploadPhoto({...props, name: "man"});
}

export function uploadWomanPhoto(props: UploadPhotoProps) {
  return uploadPhoto({...props, name: "woman"});
}

export function uploadMainPhoto(props: UploadPhotoProps) {
  return uploadPhoto({...props, name: "main"});
}

export function uploadGalleryPhoto(props: UploadPhotoProps) {
  const storageRef = ref(invitationBucket, `${props.id}/foto/${uniqueNameMaker()}.jpg`);
  return uploadBytesResumable(storageRef, props.file, {
    customMetadata: {
      seller: props.uid,
    },
  });
}

export async function deleteGalleryPhoto(photo: GalleryPhoto) {
  const storageRef = ref(invitationBucket, photo.path);
  await deleteObject(storageRef);
}
