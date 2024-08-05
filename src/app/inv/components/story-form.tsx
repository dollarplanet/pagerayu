import {useForm, useWatch} from "react-hook-form";
import {toast} from "react-hot-toast";
import Button from "@/components/button";
import {ChangeEvent, useCallback, useState} from "react";
import imageCompression from "browser-image-compression";
import {compressOption, maxPhotoSize} from "@/helpers/utils";
import addStoryAction from "../actions/add-story-action";

type Props = {
  url: string,
}

export default function(props: Props) {
  const storyForm = useForm();
  const [fileSize, setFileSize] = useState(0);
  const [loading, setLoading] = useState(false);
  const formValue = useWatch({control: storyForm.control});

  const uploadStory = async ({file}: any) => {
    try {
      setLoading(true);
      let assignedFile = file[0];

      if(fileOversize()) {
        const compression = toast.loading("Mengkompresi foto...");
        try {
          const compressed = await imageCompression(assignedFile, compressOption(
            (p) => toast.loading(`Mengkompresi foto... ${p}%`, {id: compression})
          ));
          if(compressed.size > maxPhotoSize) {
            throw new Error("MAX");
          } else {
            assignedFile = compressed;
          }

          toast.dismiss(compression);
        } catch(err: any) {
          if(err.message == "MAX") {
            toast.error("Ukuran foto masih terlalu besar setelah dikompresi, silahkan untuk kompress foto secara manual", {id: compression});
          }
          toast.error("Gagal mengkompresi foto", {id: compression});

          setLoading(false);
          return;
        }
      }

      const formData = new FormData();
      formData.append("file", assignedFile);
      const error = await addStoryAction(formData, props.url, formValue.description);

      if(error) {
        toast.error(error);
      } else {
        storyForm.reset();
      }

    } finally {
      setLoading(false);
      setFileSize(0);
    }

  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    if(e.target.files) {
      setFileSize(e.target.files[0].size);
    } else {
      setFileSize(0);
    }
  };

  const fileOversize = useCallback(() => {
    return fileSize > maxPhotoSize;
  }, [fileSize]);

  return (
    <div>
      <p className="text-gray-600 text-sm text-left">Tambah Story</p>
      <form onSubmit={storyForm.handleSubmit(uploadStory)} className="flex gap-2 flex-col items-stretch w-full">
        <input {...storyForm.register("file")} onChange={onChange} type="file" accept="image/*" className="bg-white file:text-white w-full pr-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 file:bg-teal-600 file:border-0 file:text-xs file:p-2.5 file:font-bold file:h-full" />
        {fileOversize() && <p className="text-orange-600 text-sm self-start text-left">Foto anda berukuran {(fileSize / 1024).toFixed(0)}KB, ukuran ini melebihi batas maksimum 500KB. Kami akan mengkompresi foto anda hingga memenuhi batas maksimum.</p>}
        <textarea placeholder="Deskripsi" className="px-4 py-2 border border-gray-400 rounded outline-1 outline-gray-800" {...storyForm.register("description")} />
        <Button disabled={(fileSize == 0) || loading || !formValue.description} className={`!self-start ${fileOversize() && "!bg-orange-600 hover:!bg-orange-400 disabled:!bg-gray-400"}`} type="submit">{loading ? "Loading..." : (fileOversize() ? "Kompres & Upload" : "Upload Story")}</Button>
      </form>
    </div>
  );
}