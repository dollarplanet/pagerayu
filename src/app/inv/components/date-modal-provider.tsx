"use client";

import {FormEvent, useContext} from "react";
import {Button} from "@/components/button";
import {IconButton} from "@/components/icon-button";
import {Spinner} from "@/components/spinner";
import {toast} from "react-hot-toast";
import {DateModalContext} from "../context/date-modal-context";
import {updateDateAction} from "../actions/update-date-action";
import {Timezone} from "@prisma/client";

export function DateModalProvider({children}: any) {
  const {modalOpen, modalProps, closeModal, loading, setLoading} = useContext(DateModalContext)!;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!modalProps) return;
    if(!modalProps.field) return;

    const data = new FormData(e.currentTarget);

    try {
      setLoading(true);
      await updateDateAction({
        url: modalProps.url,
        key: modalProps.field,
        value: new Date(data.get("value") as string),
        timezone: data.get("timezone") as Timezone,
      });
    } catch {
      toast.error("Terjadi kesalahan");
    } finally {
      setLoading(false);
      closeModal();
    }
  };

  return (
    <div>
      {modalOpen && <div className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur z-[1000000] flex items-center justify-center p-4">
        <form onSubmit={onSubmit} id="container" onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-white p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-black w-full max-w-lg">
          <label htmlFor="editor" className="font-bold text-sm">Edit Tanggal dan Jam</label>
          <input type="datetime-local" id="editor" className="bg-white text-black w-full px-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800" defaultValue={modalProps?.defaultValue} required={true} name="value" />
          <label htmlFor="selector" className="font-bold text-sm mt-2">Zona Waktu</label>
          <select id="selector" className="mb-4" name="timezone">
            <option selected={modalProps?.defaultTimezone === Timezone.WIB} value={Timezone.WIB}>{Timezone.WIB}</option>
            <option selected={modalProps?.defaultTimezone === Timezone.WITA} value={Timezone.WITA}>{Timezone.WITA}</option>
            <option selected={modalProps?.defaultTimezone === Timezone.WIT} value={Timezone.WIT}>{Timezone.WIT}</option>
          </select>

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
    </div>
  );
}