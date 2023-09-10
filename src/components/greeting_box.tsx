"use client";

import {useForm} from "react-hook-form";
import InputErrorMessage from "@/components/input_error_message";
import {toast} from "react-toastify";
import {toastOptions} from "@/components/toast_options";
import {useGreetingSnap} from "@/repositories/client_invitation_repo";
import {addGreeting} from "@/repositories/invitation_repo";
import {GreetingCardContract} from "@/models/greeting_card_contract";
import {motion} from "framer-motion";
import {swipeLeftProp, swipeRightProp, swipeUpProp} from "@/components/animation_props";


type Props = {
  cardWrapper: GreetingCardContract,
  id: string,
  data: any,
};

export default function GreetingBox(props: Props) {
  const greetings = useGreetingSnap(props.id);
  const {register, reset, handleSubmit, formState: {errors, isSubmitting}} = useForm();
  const CardWrapper = props.cardWrapper;

  async function submitData(data: any) {
    const res = await addGreeting(props.id, data);
    if (!res) toast.error("Gagal membuat kartu ucapan.", toastOptions);
    reset();
  }

  function emptyValidator(value: string) {
    if (value.length == 0) return "Kolom ini harus di isi";
  }

  return (
    <div className="relative w-full">
      <div className="mb-12">
        <form onSubmit={handleSubmit(submitData)} className="flex flex-col gap-2 px-4 items-start">
          <div className="self-stretch">
            <motion.div {...swipeUpProp}>
              <CardWrapper data={props.data}>
                <p className="text-xs font-bold mr-2">Nama Kamu:</p>
                <input
                  {...register("writer", {validate: emptyValidator})}
                  className="bg-transparent outline-none mb-4" />
                <InputErrorMessage>{errors.writer?.message?.toString()}</InputErrorMessage>
                <p className="text-xs font-bold mr-2 mt-2">Ucapan Kamu:</p>
                <textarea
                  {...register("description", {validate: emptyValidator})}
                  className="h-28 w-full bg-transparent outline-none" />
                <InputErrorMessage>{errors.description?.message?.toString()}</InputErrorMessage>
              </CardWrapper>
            </motion.div>
          </div>

          <p className="text-xs text-gray-400">Kartu ucapan ini dapat dilihat oleh semua orang. Harap menjaga privasi dan tidak menulis informasi sensitif.</p>

          <button disabled={isSubmitting} type="submit" className="form-button">
            Kirim
          </button>
        </form>
      </div>

      <div className="flex flex-col gap-9 p-2">
        {greetings.map(function(value, index) {
          const onRight = index % 2 == 0;
          return ((
            <div key={index} className={`w-full ${onRight ? "pl-20" : "pr-20"}`}>
              <motion.div {...(onRight ? swipeLeftProp : swipeRightProp)}>
                <CardWrapper data={props.data} onRight={onRight}>
                  <p>{value.description}</p>
                  <p className="text-xs mt-8">Dari <span className="font-bold">{value.writer}</span> - {new Date(value.createDate?.toMillis()).toLocaleString()}</p>
                </CardWrapper>
              </motion.div>
            </div>
          ));
        })}
      </div>
    </div>
  );
}
