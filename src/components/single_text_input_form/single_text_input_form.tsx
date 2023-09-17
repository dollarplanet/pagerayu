import {useForm} from "react-hook-form";
import InputSuccessMessage from "@/components/input_success_message/input_success_message";

import InputErrorMessage from "@/components/input_error_message/input_error_message";

type Props = {
  onSubmit: (data: any) => Promise<void>,
  label: string,
  hint: string,
  buttonLabel: string,
  placeholder: string,
  dataLabel: any,
  validator: any,
  presist?: boolean,
  successMessage?: string,
}

export default function SingleTextInputForm(props: Props) {
  const {register, reset, handleSubmit, formState: {isSubmitting, errors}} = useForm();

  return (
    <div className="flex flex-col gap-1">
      <div>
        <h1 className="font-semibold">{props.label}</h1>
        {props.hint && <p className="text-xs text-gray-400">{props.hint}</p>}
      </div>
      <form onSubmit={handleSubmit(async (data: any) => {
        await props.onSubmit(data);
        !props.presist && reset();
      })} className="flex flex-col gap-2 md:gap-4 md:flex-row items-start">
        <div className="w-full max-w-md">
          <input
            className="input-form"
            placeholder={props.placeholder}
            {...register(props.dataLabel, {validate: props.validator})} />
          {errors[props.dataLabel]?.message && <InputErrorMessage>{errors[props.dataLabel]?.message}</InputErrorMessage>}
          {props.successMessage && <InputSuccessMessage>{props.successMessage}</InputSuccessMessage>}
        </div>
        <button disabled={isSubmitting} type="submit" className="form-button">
          {isSubmitting ? "Loading..." : props.buttonLabel}
        </button>
      </form>
    </div>
  );
}
