"use client";

import { FormEvent, useContext } from "react";
import { Button } from "@/components/button";
import { IconButton } from "@/components/icon-button";
import { Spinner } from "@/components/spinner";
import { toast } from "react-hot-toast";
import { deletePhotoAction } from "../actions/delete-photo-action";
import { DeleteModalContext } from "../context/delete-modal-context";
import { deleteGiftAction } from "../actions/delete-gift-action";
import { deleteCoverAction } from "../actions/delete-cover-action";
import { deleteBridePhotoAction } from "../actions/delete-bride-photo-action";
import { deleteStoryAction } from "../actions/delete-story-action";

export function DeleteModalProvider({ children }: any) {
  const { modalOpen, modalProps, closeModal, loading, setLoading } = useContext(DeleteModalContext)!;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!modalProps) return;
    if (!modalProps.deleteType) return;

    try {
      setLoading(true);
      let error = undefined;

      switch (modalProps.deleteType) {
        case "bride":
          if (!modalProps.bride) return;
          error = await deleteBridePhotoAction(modalProps.url, modalProps.bride);
          break;
        case "gift":
          if (!modalProps.itemId) return;
          error = await deleteGiftAction(modalProps.itemId);
          break;
        case "story":
          if (!modalProps.itemId) return;
          error = await deleteStoryAction(modalProps.itemId);
          break;
        case "cover":
          error = await deleteCoverAction(modalProps.url);
          break;
        case "gallery":
          if (!modalProps.itemId) return;
          error = await deletePhotoAction(modalProps.itemId);
          break;
        default:
          return;
      }

      if (error) {
        toast.error(error);
      } else {
        closeModal();
        toast.success("Berhasil dihapus");
      }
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
        <form onSubmit={onSubmit} id="container" onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-black p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-white w-full max-w-lg">
          <p className="font-bold text-sm">Konfirmasi hapus?</p>
          <div className="flex gap-2">
            {!loading && <Button type="submit" form="container" className="!bg-green-950">Hapus</Button>}
            {loading && <IconButton type="submit" className="bg-gray-400 z-20">
              <Spinner className="p-2" />
            </IconButton>}
            {!loading && <Button type="button" onClick={closeModal} className="!bg-red-950">Batal</Button>}
          </div>
        </form>
      </div>}

      {children}
    </>
  );
}