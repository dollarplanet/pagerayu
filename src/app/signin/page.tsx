"use client";

import InputErrorMessage from "@/components/input_error_message/input_error_message";
import {toastOptions} from "@/components/toast_options";
import {auth} from "@/helpers/firebase_setting";
import {signInWithEmailAndPassword, getIdTokenResult} from "firebase/auth";
import {useRouter} from "next/navigation";
import {ReactNode, useState} from "react";
import {useForm} from "react-hook-form";
import {toast} from "react-toastify";

export default function SigninPage() {
  const router = useRouter();
  const {register, handleSubmit, formState: {errors}} = useForm();
  const [loading, setLoading] = useState(false);

  function onSubmit(data: any) {
    setLoading(true);

    signInWithEmailAndPassword(auth, data.email, data.password).then(function(result) {
      return getIdTokenResult(result.user);
    }).then(function(token) {
      if (token.claims.owner) {
        router.push("/owner");
        return;
      }

      if (token.claims.admin) {
        router.push("/admin");
        return;
      }

      if (token.claims.seller) {
        router.push("/invitation");
        return;
      }

      toast.error("Akun anda belum melakukan verifikasi keaslian. Hubungi admin untuk penanganan lebih lanjut.", toastOptions);
    }).catch(function(err) {
      let error = err.message;

      if (err.message == "Firebase: Error (auth/wrong-password).") {
        error = "Password salah.";
      }

      if (err.message == "Firebase: Error (auth/user-not-found).") {
        error = "Email tidak terdaftar.";
      }

      setLoading(false);

      toast.error(error, toastOptions);
    });
  }

  const emailValidation = {
    empty: function(value: string) {
      if (value.length == 0) return "Email harus di isi";
    },
    notValid: function(value: string) {
      if (!value.match(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/)) return "Email tidak valid";
    },
  };

  const passwordValidation = {
    empty: function(value: string) {
      return !(value == "") || "Password harus di isi";
    },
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
                className="input-form"
                placeholder="email"
                {...register("email", {validate: emailValidation})} />
              <InputErrorMessage className="text-red-500">{errors?.email?.message as ReactNode}</InputErrorMessage>
            </div>
            <div className="w-full">
              <input
                className="input-form"
                placeholder="password"
                type="password"
                {...register("password", {validate: passwordValidation})} />
              <InputErrorMessage className="text-red-500">{errors?.password?.message as ReactNode}</InputErrorMessage>
            </div>
            <button disabled={loading} type="submit" className="form-button">
              {loading ? "Loading" : "Masuk"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
