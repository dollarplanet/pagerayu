import {addGreeting} from "@/repositories/invitation_repo";
import {motion} from "framer-motion";
import {useForm} from "react-hook-form";
import {toast} from "react-toastify";
import {toastOptions} from "@/components/toast_options";
import {swipeUpProp} from "@/components/animation_props";
import InputErrorMessage from "@/components/input_error_message/input_error_message";
import {GreetingCardContract} from "@/models/greeting_card_contract";

type Props = {
  cardWrapper: GreetingCardContract,
  id: string,
  decorator: string,
  message: string,
};

export function GreetingInput(props: Props) {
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
              <CardWrapper decorator={props.decorator}>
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

          <p className="text-xs text-gray-400">{props.message}</p>

          <button disabled={isSubmitting} type="submit" className="form-button">
            Kirim
          </button>
        </form>
      </div>
    </div>
  );
}
