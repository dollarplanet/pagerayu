import {notEmpty} from "@/helpers/validators";
import {Field, Label, Textarea} from "@fluentui/react-components";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  name: string,
  children?: string | number,
  rows?: number,
  formHook: UseFormReturn<FieldValues, any, undefined>,
};

export function TextAreaInput(props: Props): JSX.Element {
  return (
    <Field>
      <Label className="font-semibold text-sm">{props.label}</Label>
      <Textarea
        {...props.formHook.register(props.name, {validate: notEmpty})}
        spellCheck={false}
        rows={props.rows}
        defaultValue={props.children?.toString()} />
    </Field>
  );
}
