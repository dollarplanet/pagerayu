"use client";

import {Button} from "@/components/button";
import {InputError} from "@/components/input-error";
import {createInvitationFormSchema} from "@/schemas/create-invitation-schema";
import {valibotResolver} from "@hookform/resolvers/valibot";
import {Dispatch, SetStateAction, useState} from "react";
import {FieldValues, useForm, UseFormReset} from "react-hook-form";
import {createInvitationAction} from "./create-invitation-action";
import {toast, Toaster} from "react-hot-toast";

async function onSubmit(data: any, setLoading: Dispatch<SetStateAction<boolean>>, theme: string, reset: UseFormReset<FieldValues>) {
  try {
    setLoading(true);
    const error = await createInvitationAction({
      theme: parseInt(theme),
      ...data,
    });

    if(error) {
      toast.error(error);
    } else {
      reset();
    }
  } finally {
    setLoading(false);
  }
}

type Props = {
  theme: string,
}

export function Form(props: Props) {
  const [loading, setLoading] = useState(false);
  const {register, handleSubmit, formState: {errors}, reset} = useForm({
    resolver: valibotResolver(createInvitationFormSchema),
  });

  const inputClass = "block w-full rounded border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6";

  return (
    <>
      <Toaster />
      <form onSubmit={handleSubmit((data) => onSubmit(data, setLoading, props.theme, reset))}>
        <div className="flex flex-col max-w-md items-stretch gap-4">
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
            <label htmlFor="url">URL</label>
            <p className="text-xs font-bold text-gray-600">Hanya boleh mengandung huruf, angka, dan tanda pemisah (-)</p>
            <input {...register("url")} type="text" name="url" className={inputClass} />
            <InputError errors={errors} name="url" />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <p className="text-xs font-bold text-gray-600">Password ini digunakan untuk menghapus ucapan (Minimal 6 huruf)</p>
            <input {...register("password")} defaultValue={Date.now().toString().slice(-6)} type="text" name="password" className={inputClass} />
            <InputError errors={errors} name="password" />
          </div>
          <Button disabled={loading} type="submit" className="disabled:!bg-gray-400">Buat Undangan</Button>
        </div>
      </form>
    </>
  );
}