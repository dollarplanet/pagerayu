"use client";

import {FormEvent, useContext} from "react";
import Button from "@/components/button";
import IconButton from "@/components/icon-button";
import Spinner from "@/components/spinner";
import {toast} from "react-hot-toast";
import muslimShare from "../helpers/muslim-share";
import {ShareModalContext} from "../context/share-modal-context";
import nonMuslimShare from "../helpers/non-muslim-share";

export default function({children}: any) {
  const {modalOpen, closeModal, modalProps, loading, setLoading} = useContext(ShareModalContext)!;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!modalProps) return;
    if(!modalProps.shareProps) return;

    const data = new FormData(e.currentTarget);
    const guestName = data.get("value") as string | null | undefined;
    const religion = data.get("religion") as string;

    const shareFunction = (religion == "muslim") ? muslimShare : nonMuslimShare;

    if(guestName && !/^[a-zA-Z0-9\s]*$/.test(guestName)) {
      toast.error("Nama tamu hanya boleh berisi huruf, angka, dan spasi");
      return;
    }

    try {
      setLoading(true);
      await navigator.clipboard.writeText(shareFunction({...modalProps.shareProps, guestName: guestName ?? undefined}));
      toast.success("Teks disalin ke clipboard");
    } catch {
      closeModal();
      toast.error("Gagal Menyalin Teks");
    } finally {
      setLoading(false);
      closeModal();
    }
  };

  return (
    <>
      {modalOpen && <div className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur z-[1000000] flex items-center justify-center p-4">
        <form onSubmit={onSubmit} id="container" onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-white p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-black w-full max-w-lg">
          <div className="flex flex-col items-stretch text-left w-full">
            <label htmlFor="value" className="font-bold text-sm">Nama Tamu</label>
            <input name="value" type="text" id="value" defaultValue={modalProps?.defaultValue} placeholder="Nama tamu diundang" className="w-full bg-white pr-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 px-4" />
            <div className="flex gap-2 items-center mt-4">
              <input defaultChecked type="radio" id="muslim" name="religion" value="muslim" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 rounded-full" />
              <label htmlFor="muslim" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Muslim</label>
            </div>
            <div className="flex gap-2 items-center">
              <input type="radio" id="nonmuslim" name="religion" value="nonmuslim" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 rounded-full" />
              <label htmlFor="nonmuslim" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Non Muslim</label>
            </div>
          </div>

          <div className="flex gap-2">
            {!loading && <Button type="submit" form="container">Salin Teks</Button>}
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