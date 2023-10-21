import {toISOLocal} from "@/helpers/date_formatter";
import {notEmpty} from "@/helpers/validators";
import {Timestamp} from "firebase/firestore";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  name: string,
  children: Timestamp,
  formHook: UseFormReturn<FieldValues, any, undefined>,
};

export function DateTimeInput(props: Props): JSX.Element {
  return (
    <div className="mb-4">
      <div className="flex text-accent gap-1 items-center">
        <label className="label text-sm p-0 m-0">{props.label}</label>
      </div>
      <input
        {...props.formHook.register(props.name, {validate: notEmpty})}
        spellCheck={false}
        type="datetime-local"
        defaultValue={toISOLocal(props.children.toMillis())} />
    </div>
  );
}
