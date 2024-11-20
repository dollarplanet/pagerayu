"use client";

import { FormEvent, useContext } from "react";
import { Button } from "@/components/button";
import { IconButton } from "@/components/icon-button";
import { Spinner } from "@/components/spinner";
import { toast } from "react-hot-toast";
import { DeleteGreetingModalContext } from "../context/delete-greeting-modal-context";
import { deleteGreetingAction } from "../actions/delete-greeting-action";

export function DeleteGreetingModalProvider({ children }: any) {
  const { modalOpen, modalProps, closeModal, loading, setLoading } = useContext(DeleteGreetingModalContext)!;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!modalProps) return;
    if (!modalProps.greetingId) return;

    const data = new FormData(e.currentTarget);

    try {
      setLoading(true);
      const error =await deleteGreetingAction(modalProps.greetingId, data.get("value") as string, modalProps.url);

      if (error) {
        toast.error(error);
      } else {
        closeModal();
        toast.success("Ucapan berhasil dihapus");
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
          <label htmlFor="editor" className="font-bold text-sm">Masukan password</label>
          <input id="editor" className="bg-black text-white w-full px-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800" required={true} name="value" />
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