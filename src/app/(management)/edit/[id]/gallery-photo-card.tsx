import {ToastLoadingContent} from "@/components/toast-loading-content";
import {toastOptions} from "@/components/toast-options";
import {deletePhotoGallery} from "@/functions/delete-photo-gallery";
import {GalleryPhoto} from "@/models/media";
import Image from "next/image";
import {BiSolidTrash} from "react-icons/bi";
import {toast} from "react-toastify";

type Props = {
  index: number,
  photo: GalleryPhoto,
  url: string,
};

export function GalleryPhotoCard(props: Props) {
  async function deleteImage() {
    const toastId = toast.loading(<ToastLoadingContent message="Menghapus seller" />, toastOptions);
    try {
      const res = await deletePhotoGallery({
        path: props.photo.path,
        url: props.url,
      });
      toast.update(toastId, {
        ...toastOptions,
        render: res.data?.message,
        type: "success",
      });
    } catch (err: any) {
      toast.update(toastId, {
        ...toastOptions,
        render: err?.message,
        type: "error",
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
