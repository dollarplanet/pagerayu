import InputErrorMessage from "@/components/input_error_message";
import {toISOLocal} from "@/helpers/date_formatter";
import {notEmpty} from "@/helpers/validators";
import {Timestamp} from "firebase/firestore";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  name: string,
  children: Timestamp,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  error?: string,
};

export function DateTimeInput(props: Props): JSX.Element {
  return (
    <div>
      <div className="flex text-accent gap-1 items-center">
        <label className="label text-sm p-0 m-0 my-1">{props.label}</label>
      </div>
      <input
        {...props.formHook.register(props.name, {validate: notEmpty})}
        spellCheck={false}
        type="datetime-local"
        defaultValue={toISOLocal(props.children.toMillis())} />
      {props.error && <InputErrorMessage>{props.error}</InputErrorMessage>}
    </div>
  );
}
