import galleryUploadAction from "@/app/inv/gallery-upload-action";
import {useForm} from "react-hook-form";
import {toast} from "react-hot-toast";
import Button from "./button";
import {ChangeEvent, useCallback, useState} from "react";

type Props = {
  url: string,
}

export default function(props: Props) {
  const galleryForm = useForm();
  const [fileSize, setFileSize] = useState(0);
  const [loading, setLoading] = useState(false);

  const uploadImage = async ({file}: any) => {
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file[0]);
    const error = await galleryUploadAction(formData, props.url);

    if(error) {
      toast.error(error);
    } else {
      galleryForm.reset();
    }

    setLoading(false);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFileSize(e.target.files[0].size);
    } else {
      setFileSize(0);
    }
  };

  const fileOversize = useCallback(() => {
    return (fileSize / 1024 /1024) > 1;
  }, [fileSize]);

  return (
    <form onSubmit={galleryForm.handleSubmit(uploadImage)} className="flex gap-2 flex-col items-stretch w-full">
      <input {...galleryForm.register("file")} onChange={onChange} type="file" accept="image/*" className="bg-white w-full pr-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 file:bg-teal-300 file:border-0 file:text-xs file:p-2.5 file:font-bold file:h-full" />
      {fileOversize() && <p className="text-orange-600 text-sm self-start text-left">Foto anda berukuran {(fileSize / 1024 /1024).toFixed(2)} MB, ukuran ini melebihi batas maksimum 1 MB. Kami akan mengkompresi foto anda hingga memenuhi batas maksimum.</p>}
      <Button disabled={(fileSize == 0) || loading} className={`!self-start ${fileOversize() && "!bg-orange-600 hover:!bg-orange-400"}`} type="submit">{loading ? "Loading..." : (fileOversize() ? "Kompres & Upload" : "Upload Foto")}</Button>
    </form>
  );
}