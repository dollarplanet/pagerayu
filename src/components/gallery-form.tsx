import galleryUploadAction from "@/app/inv/gallery-upload-action";
import {useForm} from "react-hook-form";
import {toast} from "react-hot-toast";
import Button from "./button";

type Props = {
  url: string,
  themeUrl: string,
}

export default function(props: Props) {
  const galleryForm = useForm();

  const uploadImage = async ({file}: any) => {
    const formData = new FormData();
    formData.append("file", file[0]);
    const error = await galleryUploadAction(formData, props.url, props.themeUrl);

    if(error) {
      toast.error(error);
    } else {
      galleryForm.reset();
    }
  };

  return (
    <form onSubmit={galleryForm.handleSubmit(uploadImage)}>
      <input {...galleryForm.register("file")} type="file" accept="image/*" />
      <Button type="submit">Upload Foto</Button>
    </form>
  );
}