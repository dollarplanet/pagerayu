"use client";

import InputErrorMessage from "@/components/input_error_message";
import {toastOptions} from "@/components/toast_options";
import {signin} from "@/helpers/auth_helper";
import {notEmpty, validEmail} from "@/helpers/validators";
import {useRouter} from "next/navigation";
import {ReactNode, useState} from "react";
import {useForm} from "react-hook-form";
import {toast} from "react-toastify";

export default function SigninPage() {
  const router = useRouter();
  const {register, handleSubmit, formState: {errors}} = useForm();
  const [loading, setLoading] = useState(false);

  async function onSubmit(data: any) {
    setLoading(true);

    try {
      const res = await signin(data);
      if (res.session.user.app_metadata.privs?.includes("owner")) {
        router.push("/owner");
      } else if (res.session.user.app_metadata.privs?.includes("admin")) {
        router.push("/admin");
      } else if (res.session.user.app_metadata.privs?.includes("seller")) {
        router.push("/invitation");
      } else {
        toast.error("Akun anda belum melakukan verifikasi keaslian. Hubungi admin untuk penanganan lebih lanjut.", toastOptions);
      }
    } catch (err: any) {
      toast.error(err.toString(), toastOptions);
    } finally {
      setLoading(false);
    }
  }

  const emailValidation = {
    empty: notEmpty,
    notValid: validEmail,
  };

  return (
    <main className="h-screen">
      <div className="h-full w-full flex flex-col items-center justify-stretch">
        <div className="md:shadow-lg w-full max-w-lg bg-white rounded-md m-auto flex flex-col gap-4 items-center p-12">
          <h1 className="text-xl font-bold">Signin <span className="text-teal-500">pagerayu.com</span></h1>
          <hr className="w-full" />

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 items-center justify-stretch w-full">
            <div className="w-full">
              <input
                type="text"
                placeholder="email"
                {...register("email", {validate: emailValidation})} />
              <InputErrorMessage className="text-red-500">{errors?.email?.message as ReactNode}</InputErrorMessage>
            </div>
            <div className="w-full">
              <input
                placeholder="password"
                type="password"
                {...register("password", {validate: notEmpty})} />
              <InputErrorMessage className="text-red-500">{errors?.password?.message as ReactNode}</InputErrorMessage>
            </div>
            <button disabled={loading} type="submit" className="but-primary">
              {loading ? "Loading" : "Masuk"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
