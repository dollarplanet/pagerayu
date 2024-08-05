"use client";

import Button from "@/components/button";
import {payment} from "@prisma/client";
import {useForm} from "react-hook-form";
import {valibotResolver} from '@hookform/resolvers/valibot';
import {addGiftFormSchema} from "@/schemas/add-gift-schema";
import InputError from "@/components/input-error";
import {useState} from "react";
import addGiftAction from "../actions/add-gift-action";
import {toast} from "react-hot-toast";

type Props = {
  payments: payment[];
  url: string;
}

export default function(props: Props) {
  const [loading, setLoading] = useState(false);
  const {register, handleSubmit, reset, formState: {errors}} = useForm({
    resolver: valibotResolver(addGiftFormSchema),
  });

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const error = await addGiftAction({
        url: props.url,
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
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <p className="text-gray-600 text-sm self-start text-left">Tambah Wedding Gift</p>
      <div className="flex flex-col items-sterch w-full gap-2">
        <div className="flex items-center rounded border border-gray-400 outline-1 outline-gray-800">
          <label className="bg-teal-600 text-white rounded-l h-full p-2.5 text-xs font-bold">Metode</label>
          <select {...register("paymentId", {valueAsNumber: true})} defaultValue={6} className="bg-white flex-1 text-black w-full px-4 h-9 rounded-r">
            {props.payments.map((pay) => (
              <option key={pay.id} value={pay.id}>{pay.name}</option>
            ))}
          </select>
        </div>
        <InputError errors={errors} name="paymentId" />
        <div className="flex items-center rounded border border-gray-400 outline-1 outline-gray-800">
          <label className="bg-teal-600 text-white rounded-l h-full p-2.5 text-xs font-bold">Atas Nama</label>
          <input {...register("accountName")} className="bg-white flex-1 text-black w-full px-4 h-9 rounded-r" />
        </div>
        <InputError errors={errors} name="accountName" />
        <div className="flex items-center rounded border border-gray-400 outline-1 outline-gray-800">
          <label className="bg-teal-600 text-white rounded-l h-full p-2.5 text-xs font-bold">Nomor Rekening / E-Wallet</label>
          <input {...register("accountNumber")} className="bg-white flex-1 text-black w-full px-4 h-9 rounded-r" />
        </div>
        <InputError errors={errors} name="accountNumber" />
        <Button disabled={loading} type="submit" className="disabled:!bg-gray-400">Tambah</Button>
      </div>
    </form>
  );
}