import {useForm} from "react-hook-form";
import {toast} from "react-hot-toast";
import {Button} from "@/components/button";
import {ChangeEvent, useCallback, useContext, useEffect, useState} from "react";
import {changeCoverAction} from "@/app/inv/actions/change-cover-action";
import {maxPhotoSize} from "@/helpers/utils";
import {CoverFormModalContext} from "../context/cover-form-modal-context";
import {IconButton} from "@/components/icon-button";
import {Spinner} from "@/components/spinner";
import {deleteCoverAction} from "../actions/delete-cover-action";
import browserCompress from "../helpers/browser-compress";


export function CoverFormProvider({children}: any) {
  const coverForm = useForm();
  const [fileSize, setFileSize] = useState(0);
  const {loading, setLoading, modalOpen, modalProps, closeModal} = useContext(CoverFormModalContext)!;

  const uploadImage = async ({file}: any) => {
    if(!modalProps?.url) return;
    try {
      setLoading(true);
      const assignedFile = await browserCompress(file[0], fileOversize());

      const formData = new FormData();
      formData.append("file", assignedFile);
      const error = await changeCoverAction(formData, modalProps.url);

      if(error) {
        toast.error(error);
      } else {
        coverForm.reset();
        closeModal();
        setFileSize(0);
      }

    } finally {
      setLoading(false);
    }
  };

  const onChange = async (e: ChangeEvent<HTMLInputElement>) => {
    try {
      await document.documentElement.requestFullscreen();
      await screen.orientation.lock("portrait");
    } catch {
      // do nothing
    }

    if(e.target.files) {
      setFileSize(e.target.files[0].size);
    } else {
      setFileSize(0);
    }
  };

  const fileOversize = useCallback(() => {
    return fileSize > maxPhotoSize;
  }, [fileSize]);

  useEffect(() => {
    if (!modalOpen) {
      setFileSize(0);
    }
  }, [modalOpen]);

  const onDelete = async () => {
    if(!modalProps) return;
    
    const answer =  confirm("Yakin ingin menghapus foto sampul?");
    if (!answer) return;

    try {
      setLoading(true);
      await deleteCoverAction(modalProps.url);
      toast.success("Perubahan berhasil disimpan");
    } catch {
      toast.error("Terjadi kesalahan");
    } finally {
      setLoading(false);
      closeModal();
    }
  };

  return (
    <>
      {modalOpen && <div className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur z-[1000000] flex items-center justify-center p-4">
        <form onSubmit={coverForm.handleSubmit(uploadImage)} onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-white p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-black w-full max-w-lg">
          <label htmlFor="file" className="font-bold text-sm">Ganti Foto Sampul</label>
          <input id="file" {...coverForm.register("file")} onChange={onChange} type="file" accept="image/*" className="bg-white file:text-white w-full pr-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 file:bg-teal-600 file:border-0 file:text-xs file:p-2.5 file:font-bold file:h-full" />
          {fileOversize() && <p className="text-orange-600 text-sm self-start text-left">Foto anda berukuran {(fileSize / 1024).toFixed(0)}KB, ukuran ini melebihi batas maksimum 500KB. Kami akan mengkompresi foto anda hingga memenuhi batas maksimum.</p>}
          <div className="flex gap-2">
            {!loading && <Button disabled={fileSize === 0} className={`!self-start ${fileOversize() && "!bg-orange-600 hover:!bg-orange-400 disabled:!bg-gray-400"}`} type="submit">{"Upload"}</Button>}
            {!loading && <Button onClick={() => onDelete()} className="self-start !bg-red-600 hover:!bg-red-400" type="button">Hapus</Button>}
            {loading && <IconButton type="submit" className="bg-gray-400 z-20">
              <Spinner className="p-2" />
            </IconButton>}
            {!loading && <Button type="button" onClick={closeModal} className="!bg-red-600 hover:!bg-red-400">Batal</Button>}
          </div>
        </form>
      </div>}

      {children}
    </>
  );
}