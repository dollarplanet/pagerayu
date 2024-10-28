"use client";
import {Button} from "@/components/button";
import {useRouter} from "next/navigation";
import {toast, Toaster} from "react-hot-toast";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {deleteForeverFormSchema} from "@/schemas/delete-forever-schema";
import {valibotResolver} from "@hookform/resolvers/valibot";
import {InputError} from "@/components/input-error";
import {deleteForeverAction} from "./delete-forever-action";

type Props = {
  url: string
}

export function Modal(props: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {register, getValues, formState: {errors, isValid}, resetField, trigger} = useForm({
    resolver: valibotResolver(deleteForeverFormSchema),
  });

  const goBack = () => {
    if(!loading) {
      router.replace("/trash", {scroll: false});
      toast.dismiss();
    }
  };

  const onDelete = async () => {
    await trigger();

    if(!isValid) {
      return;
    }

    const value = getValues();
    if(value.key !== props.url.split("/")[1]) {
      resetField("key", {defaultValue: ""});
      setLoading(false);
      return;
    }

    try {
      toast.dismiss();
      setLoading(true);
      toast.loading("Menghapus undangan...");
      await deleteForeverAction(props.url);
      toast.dismiss();
      router.replace("/trash", {scroll: false});
    } catch(error) {
      toast.dismiss();
      toast.error("Gagal meghapus undangan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div onClick={goBack} className="z-30 fixed top-0 left-0 flex items-center justify-center w-full h-view bg-black/30 p-4">
      <div onClick={e => e.stopPropagation()} className="bg-white p-8 rounded flex flex-col items-center text-center gap-1">
        <h3 className="font-bold text-lg">Konfirmasi Penghapusan</h3>
        <p>Anda yakin akan menghapus undangan <span className="font-bold text-teal-600">{props.url}</span> selamanya?</p>
        <p>Tindakan ini tidak dapat diurungkan, silahkan ketik <span className="font-bold text-red-600">{props.url.split("/")[1]}</span> untuk melanjutkan.</p>

        <div className="flex flex-col items-start w-full max-w-xs mt-4">
          <label htmlFor="key" className="text-xs">Kata Kunci</label>
          <input {...register("key")} type="text" name="key" className="block w-full rounded border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6" />
          <InputError errors={errors} name="key" />
        </div>

        <div className="flex gap-2 md:self-end mt-4">
          <Button disabled={loading} onClick={goBack} className="!bg-gray-300 !hover:bg-gray-200 !text-black disabled:bg-gray-300">Batal</Button>
          <Button onClick={onDelete} className="disabled:!bg-gray-300 !bg-red-600 !text-white" disabled={loading}>Hapus</Button>
        </div>
      </div>

      <Toaster />
    </div>
  );
}