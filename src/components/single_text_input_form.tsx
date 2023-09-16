import {FieldError, FieldErrorsImpl, Merge} from "react-hook-form";
import InputSuccessMessage from "@/components/input_success_message/input_success_message";

import {default as InputErrorMessage} from "@/components/input_error_message/input_error_message";

type Props = {
  onSubmit: () => void,
  label: string,
  hint: string,
  isSubmitting: boolean,
  errorMessage: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined,
  buttonLabel: string,
  placeholder: string,
  register: any,
  successMessage?: string,
}

export default function SingleTextInputForm(props: Props) {
  return (
    <div className="flex flex-col gap-1">
      <div>
        <h1 className="font-semibold">{props.label}</h1>
        {props.hint && <p className="text-xs text-gray-400">{props.hint}</p>}
      </div>
      <form onSubmit={props.onSubmit} className="flex flex-col gap-2 md:gap-4 md:flex-row items-start">
        <div className="w-full max-w-md">
          <input
            className="input-form"
            placeholder={props.placeholder}
            {...props.register} />
          {props.errorMessage && <InputErrorMessage>{props.errorMessage}</InputErrorMessage>}
          {props.successMessage && <InputSuccessMessage>{props.successMessage}</InputSuccessMessage>}
        </div>
        <button disabled={props.isSubmitting} type="submit" className="form-button">
          {props.isSubmitting ? "Loading..." : props.buttonLabel}
        </button>
      </form>
    </div>
  );
}
