import InputErrorMessage from "@/components/input_error_message";
import {notEmpty} from "@/helpers/validators";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  name: string,
  children?: string | number,
  rows?: number,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  error?: string,
};

export function TextAreaInput(props: Props): JSX.Element {
  return (
    <div>
      <div className="flex text-accent gap-1 items-center">
        <label className="label text-sm p-0 m-0 my-1">{props.label}</label>
      </div>
      <textarea
        {...props.formHook.register(props.name, {validate: notEmpty})}
        spellCheck={false}
        rows={props.rows ?? 3}
        defaultValue={props.children} />
      {props.error && <InputErrorMessage>{props.error}</InputErrorMessage>}
    </div>
  );
}
