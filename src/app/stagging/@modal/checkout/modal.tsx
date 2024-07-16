"use client";
import Button from "@/components/button";
import {useRouter} from "next/navigation";
import restoreAction from "./restore-action";
import {toast, Toaster} from "react-hot-toast";
import {useState} from "react";
import InputError from "@/components/input-error";
import {useForm} from "react-hook-form";
import {valibotResolver} from "@hookform/resolvers/valibot";
import * as bot from "valibot";

const schema = bot.strictObject({
  man: bot.pipe(
    bot.string(),
    bot.nonEmpty("Silakan isi nama lengkap pria"),
  ),
  woman: bot.pipe(
    bot.string(),
    bot.nonEmpty("Silakan isi nama lengkap wanita"),
  ),
  hp: bot.pipe(
    bot.string(),
    bot.nonEmpty("Silakan isi nomor HP"),
  ),
});

type Props = {
  theme: string
}

export default function(props: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {register, handleSubmit, formState: {errors}} = useForm({
    resolver: valibotResolver(schema),
  });

  const goBack = () => {
    if(!loading) {
      router.replace("/stagging", {scroll: false});
      toast.dismiss();
    }
  };

  const onSubmit = async (data: any) => {
    try {
      toast.dismiss();
      setLoading(true);
      toast.loading("Memesan undangan...");
      await restoreAction({
        ...data,
        theme: props.theme,
      });
      toast.dismiss();
    } catch(error) {
      toast.dismiss();
      toast.error("Gagal memesan undangan");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-64 block w-full rounded border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6";

  return (
    <div onClick={goBack} className="z-30 fixed top-0 left-0 flex items-center justify-center w-full h-screen bg-black/30 p-4">
      <div onClick={e => e.stopPropagation()} className="bg-white p-8 rounded flex flex-col items-center text-center gap-1">
        <h3 className="font-bold text-lg mb-8">Lengkapi Data</h3>

        <form id="create" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col w-full max-w-md items-stretch gap-4">
            <div>
              <label htmlFor="man">Nama Lengkap Pria</label>
              <input {...register("man")} type="text" name="man" className={inputClass} />
              <InputError errors={errors} name="man" />
            </div>
            <div>
              <label htmlFor="woman">Nama Lengkap Wanita</label>
              <input {...register("woman")} type="text" name="woman" className={inputClass} />
              <InputError errors={errors} name="woman" />
            </div>
            <div>
              <label htmlFor="hp">Nomor HP</label>
              <input {...register("hp")} type="text" name="hp" className={inputClass} />
              <InputError errors={errors} name="hp" />
            </div>
          </div>
        </form>

        <div className="flex gap-2 md:self-end mt-4">
          <Button disabled={loading} onClick={goBack} className="!bg-gray-300 !hover:bg-gray-200 !text-black disabled:bg-gray-300">Batal</Button>
          <Button form="create" type="submit" className="disabled:bg-gray-300" disabled={loading}>Oke</Button>
        </div>
      </div>

      <Toaster />
    </div>
  );
}