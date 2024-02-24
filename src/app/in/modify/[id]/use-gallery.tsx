import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import {ListBlobResult} from "@vercel/blob";
import {upload} from "@vercel/blob/client";
import {useCallback, useEffect, useState} from "react";

export default function(id: string) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [gallery, setGallery] = useState<ApiRes<ListBlobResult>>({
    state: "loading",
  });
  const [galleryLoad, setGalleryLoad] = useState<ApiRes<string>>({
    state: "success",
  });

  const getGallery = async () => {
    try {
      setGallery({
        state: "loading",
        data: gallery.data,
      });
      const res = await api.get(`/api/invitation/gallery?id=${id}`).json<any>();
      setGallery({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setGallery({
        state: "fail",
        message: err.message,
      });
    }
  };

  const onCancel = useCallback((val: File) => {
    setSelectedFiles((prev) => {
      return prev.filter((fil) => fil != val);
    });
  }, []);

  const onDrop = useCallback((files: File[]) => {
    setSelectedFiles((prev) => {
      let current: File[] = [];
      current = files.filter((file) => {
        const one = file.type.includes("image/");
        const two = !(prev.map((val) => val.name).includes(file.name));
        let three = true;

        if(!two && (prev.find((val) => (val.name === file.name) && (val.size === file.size))?.size === file.size)) {
          three = false;
        }

        return one && three;
      });


      const temp: File[] = [];

      for(const cur of current) {
        if(prev.length + temp.length < 12) {
          temp.push(cur);
        } else {
          break;
        }
      }

      return [
        ...prev,
        ...temp,
      ];
    });
  }, []);

  async function uploadImage() {
    try {
      for(const file of selectedFiles) {
        setGalleryLoad({
          state: "loading",
          data: file.name,
        });

        await upload(
          `gallery/${id}/${file.name}`,
          file,
          {
            access: 'public',
            handleUploadUrl: '/api/blob/upload',
          },
        );
      }
    } finally {
      setGalleryLoad({
        state: "success",
      });
      setSelectedFiles([]);
      getGallery();
    }
  }

  const deleteGallery = async (url: string) => {
    try {
      setGallery({
        state: "loading",
        data: gallery.data,
      });
      await api.delete(`/api/invitation/gallery`, {
        json: {
          url: url,
        }
      });
      const res = await api.get(`/api/invitation/gallery?id=${id}`).json<any>();
      setGallery({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setGallery({
        state: "fail",
        message: err.message,
        data: gallery.data,
      });
    }
  };

  useEffect(() => {
    getGallery();
  }, []);

  return {selectedFiles, uploadImage, onDrop, onCancel, gallery, galleryLoad, deleteGallery};
}