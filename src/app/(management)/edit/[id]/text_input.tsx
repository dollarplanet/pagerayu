import {notEmpty} from "@/helpers/validators";
import {Field, Input, Label} from "@fluentui/react-components";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  name: string,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  children?: string | number,
};

export function TextInput(props: Props): JSX.Element {
  return (
    <Field>
      <Label className="font-semibold text-sm">{props.label}</Label>
      <Input
        {...props.formHook.register(props.name, {validate: notEmpty})}
        spellCheck={false}
        type="text"
        defaultValue={props.children?.toString()} />
    </Field>
  );
}
