import {toastOptions} from "@/components/toast_options";
import {GalleryPhoto} from "@/models/media";
import {deleteGalleryPhoto} from "@/repositories/invitation_storage";
import Image from "next/image";
import {BiSolidTrash} from "react-icons/bi";
import {toast} from "react-toastify";

type Props = {
  index: number,
  photo: GalleryPhoto,
};

export function GalleryPhotoCard(props: Props) {
  async function deleteImage() {
    const toastId = toast.loading("Menghapus foto", toastOptions);
    try {
      await deleteGalleryPhoto(props.photo);
      toast.update(toastId, {
        ...toastOptions,
        render: "Berhasil menghapus foto",
        type: "success",
        isLoading: false,
      });
    } catch (err: any) {
      toast.update(toastId, {
        ...toastOptions,
        render: err?.message,
        type: "error",
        isLoading: false,
      });
    }
  }

  return (
    <div className="h-32 w-full relative">
      <Image
        key={props.index}
        width={400}
        height={400}
        alt="image"
        className="object-cover h-32 w-full rounded-lg relative m-0"
        src={props.photo.source} />

      <button
        onClick={deleteImage}
        type="button"
        className="bg-white p-1 rounded-lg border-none text-red-500 absolute top-2 right-2">

        <BiSolidTrash size={24} />
      </button>
    </div>
  );
}
