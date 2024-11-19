"use client";

import {FormEvent, useContext} from "react";
import {EditorModalContext} from "../context/editor-modal-context";
import {updateInvitationAction} from "../actions/update-invitation-action";
import {AutoTextarea} from "@/components/auto-textarea";
import {Button} from "@/components/button";
import {IconButton} from "@/components/icon-button";
import {Spinner} from "@/components/spinner";
import {toast} from "react-hot-toast";

export function EditorModalProvider({children}: any) {
  const {modalOpen, modalProps, closeModal, loading, setLoading} = useContext(EditorModalContext)!;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!modalProps) return;
    if(!modalProps.field) return;

    const data = new FormData(e.currentTarget);

    try {
      setLoading(true);
      await updateInvitationAction({
        url: modalProps.url,
        key: modalProps.field,
        value: data.get("value"),
      });
      toast.success("Perubahan berhasil disimpan");
    } catch {
      toast.error("Terjadi kesalahan");
    }finally {
      setLoading(false);
      closeModal();
    }
  };

  return (
    <>
      {modalOpen && <div  className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur z-[1000000] flex items-center justify-center p-4">
        <form onSubmit={onSubmit} id="container" onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-white p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-black w-full max-w-lg">
          <label htmlFor="editor" className="font-bold text-sm">Edit Konten</label>
          {(modalProps?.type === "text") && <input id="editor" className="bg-white text-black w-full px-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800" defaultValue={modalProps.defaultValue} required={true} name="value" />}
          {(modalProps?.type === "textarea") && <AutoTextarea id="editor" className="bg-white text-black w-full px-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800" defaultValue={modalProps.defaultValue} required={true} name="value" />}
          <div className="flex gap-2">
            {!loading && <Button type="submit" form="container">Simpan</Button>}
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