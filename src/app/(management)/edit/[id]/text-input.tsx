import InputErrorMessage from "@/components/input-error-message";
import {notEmpty} from "@/helpers/validators";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  name: string,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  children?: string | number,
  error?: string,
};

export function TextInput(props: Props): JSX.Element {
  return (
    <div>
      <div className="flex text-accent gap-1 items-center">
        <label className="label text-sm p-0 m-0 my-1">{props.label}</label>
      </div>
      <input
        {...props.formHook.register(props.name, {validate: notEmpty})}
        spellCheck={false}
        type="text"
        defaultValue={props.children} />
      {props.error && <InputErrorMessage>{props.error}</InputErrorMessage>}
    </div>
  );
}
