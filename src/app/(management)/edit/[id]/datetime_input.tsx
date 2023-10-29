import {toISOLocal} from "@/helpers/date_formatter";
import {notEmpty} from "@/helpers/validators";
import {Field, Input, Label} from "@fluentui/react-components";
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
    <Field>
      <Label className="font-semibold text-sm">{props.label}</Label>
      <Input
        {...props.formHook.register(props.name, {validate: notEmpty})}
        spellCheck={false}
        type="datetime-local"
        defaultValue={toISOLocal(props.children.toMillis())} />
    </Field>
  );
}
