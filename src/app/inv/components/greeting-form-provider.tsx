"use client";

import {useContext} from "react";
import {Button} from "@/components/button";
import {IconButton} from "@/components/icon-button";
import {Spinner} from "@/components/spinner";
import {GreetingModalContext} from "../context/greeting-modal-context";
import {useForm} from "react-hook-form";
import {valibotResolver} from "@hookform/resolvers/valibot";
import {addGreetingFormSchema} from "@/schemas/add-greeting-schema";
import {addGreetingAction} from "../actions/add-greeting-action";
import {toast} from "react-hot-toast";
import {InputError} from "@/components/input-error";
import {BiCheckCircle, BiCircle} from "react-icons/bi";

export function GreetingFormProvider({children}: any) {
  const {modalOpen, closeModal, modalProps, loading, setLoading} = useContext(GreetingModalContext)!;
  const {register, handleSubmit, formState: {errors}, reset} = useForm({
    resolver: valibotResolver(addGreetingFormSchema),
  });

  const onSubmit = async (data: any) => {
    if(!modalProps) return;
    const error = await addGreetingAction({
      url: modalProps.url,
      ...data,
    });

    if(error) {
      toast.error(error);
    } else {
      reset();
      setLoading(false);
      closeModal();
      toast.success("Perubahan berhasil disimpan");
    }
  };

  return (
    <>
      {modalOpen && <div  className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur z-[1000000] flex items-center justify-center p-4">
        <form onSubmit={handleSubmit(onSubmit)} id="container" onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-white p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-black w-full max-w-lg">
          <div className="flex flex-col items-stretch text-left">
            <label htmlFor="writer" className="font-bold text-sm">Nama</label>
            <input {...register("writer")} placeholder="Nama anda" className="bg-white text-black w-full px-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800" id="writer" />
            <InputError errors={errors} name="writer" />
          </div>

          <div className="flex flex-col items-stretch text-left w-full">
            <label htmlFor="description" className="font-bold text-sm">Keterangan</label>
            <textarea {...register("description")} placeholder="Tulis keterangan" className="w-full bg-white pr-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 px-4 pt-2 min-h-32" id="description" />
            <InputError errors={errors} name="description" />
          </div>

          <div className="flex flex-col items-stretch text-left w-full">
            <input type="checkbox" className="peer hidden" {...register("present")} id="present" />
            <label htmlFor="present" className="flex gap-2 border border-gray-400 peer-checked:border-green-600 items-center rounded py-2 px-4 bg-gray-200 text-black font-albert peer-checked:bg-green-200 peer-checked:peer-[&_.check]:block peer-checked:peer-[&_.uncheck]:hidden">
              <BiCheckCircle className="check peer hidden text-green-600" />
              <BiCircle className="uncheck peer block text-gray-600" />
              <p>Saya akan menghadiri acara</p>
            </label>
            <InputError errors={errors} name="present" />
          </div>

          <div className="flex gap-2">
            {!loading && <Button type="submit" form="container">Kirim</Button>}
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