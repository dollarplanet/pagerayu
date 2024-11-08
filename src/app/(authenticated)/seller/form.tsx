"use client";

import { Button } from "@/components/button";
import { InputError } from "@/components/input-error";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { addSellerAction } from "./add-seller-action";
import { toast } from "react-hot-toast";
import { addSellerSchema } from "@/schemas/add-seller-schema";
import { IconButton } from "@/components/icon-button";
import { PiQrCode } from "react-icons/pi";

export function Form() {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: valibotResolver(addSellerSchema),
  });

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const error = await addSellerAction(data);

      if (error) {
        toast.error(error);
      } else {
        reset();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full items-stretch gap-1 max-w-md">
        <label htmlFor="email">Email Calon Seller</label>
        <div className="flex w-full items-center justify-stretch gap-2">
          <input {...register("email")} type="email" name="email" className="w-full rounded border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6" />
          <IconButton disabled={loading} className="disabled:!bg-gray-400 !bg-blue-100"><PiQrCode /></IconButton>
          <Button disabled={loading} type="submit" className="disabled:!bg-gray-400">Tambah</Button>
        </div>
        <InputError errors={errors} name="email" />
      </form>
    </>
  );
}