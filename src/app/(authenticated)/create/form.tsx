"use client";

import { Button } from "@/components/button";
import { InputError } from "@/components/input-error";
import { createInvitationFormSchema } from "@/schemas/create-invitation-schema";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { createInvitationAction } from "./create-invitation-action";
import { toast } from "react-hot-toast";
import { currentIndonesianTimzone } from "@/helpers/date-formatter";
import { BiSolidInfoCircle } from "react-icons/bi";


type Props = {
  theme: string;
  themeUrl: string;
}

export function Form(props: Props) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: valibotResolver(createInvitationFormSchema),
  });

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const error = await createInvitationAction({
        theme: parseInt(props.theme),
        timezone: currentIndonesianTimzone(),
        ...data,
      });

      if (error) {
        toast.error(error);
      } else {
        reset();
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "block w-full rounded border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6";

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex gap-2 items-start">
          <BiSolidInfoCircle className="text-red-600" />
          <p className="text-sm font-medium text-red-600 mb-2">Semua data dibawah ini tidak bisa diubah setelah undangan dibuat!</p>
        </div>
        <div className="flex flex-col max-w-md items-stretch gap-4">
          <div>
            <label htmlFor="man">Nama Lengkap Pria</label>
            <input {...register("man")} type="text" name="man" id="man" className={inputClass} />
            <InputError errors={errors} name="man" />
          </div>
          <div>
            <label htmlFor="woman">Nama Lengkap Wanita</label>
            <input {...register("woman")} type="text" name="woman" id="woman" className={inputClass} />
            <InputError errors={errors} name="woman" />
          </div>
          <div>
            <label htmlFor="url">URL</label>
            <p className="text-xs font-bold text-gray-600">Hanya boleh mengandung huruf, angka, dan tanda pemisah (-)</p>
            <div className="flex items-center justify-stretch gap-0">
              <label htmlFor="url" className="bg-gray-200 h-9 pl-2 flex flex-1 min-w-max items-center w-full rounded-l font-medium text-sm">
                <p>{process.env.NEXT_PUBLIC_HOSTNAME}/inv/{props.themeUrl}/</p>
              </label>
              <input {...register("url")} type="text" name="url" id="url" className={`${inputClass} !rounded-l-none w-full border-l-0 !outline-0 !pl-1 !font-bold`} />
            </div>
            <InputError errors={errors} name="url" />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <p className="text-xs font-bold text-gray-600">Password ini digunakan untuk menghapus ucapan (Minimal 6 huruf)</p>
            <input {...register("password")} id="password" defaultValue={Date.now().toString().slice(-6)} type="text" name="password" className={inputClass} />
            <InputError errors={errors} name="password" />
          </div>
          <Button disabled={loading} type="submit" className="disabled:!bg-gray-400">Buat Undangan</Button>
        </div>
      </form>
    </>
  );
}