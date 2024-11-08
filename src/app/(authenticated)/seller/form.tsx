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
import { resetDemoAction } from "./reset-demo-action";

export function Form() {
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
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
        toast.success("Berhasil menambahkan seller");
      }
    } finally {
      setLoading(false);
    }
  };

  const onReset = async () => {
    try {
      setResetLoading(true);
      const error = await resetDemoAction();

      if (error) {
        toast.error(error);
      } else {
        reset();
        toast.success("Berhasil reset data demo");
      }
    } finally {
      setResetLoading(false);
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
      <Button disabled={resetLoading} type="button" onClick={onReset} className="disabled:!bg-gray-400 fixed bottom-4 right-4 !bg-red-500`">Reset Demo</Button>
    </>
  );
}