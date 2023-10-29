import {Button, Field, Label} from "@fluentui/react-components";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  onSubmit: (data: any) => void,
};

export function PhotoInput(props: Props) {
  return (
    <form onSubmit={props.formHook.handleSubmit(props.onSubmit)}>
      <Field>
        <Label className="font-semibold text-sm">{props.label}</Label>
        <div className="flex gap-2">
          <input className="border grow p-1" type="file" accept="image/*" {...props.formHook.register("picture")} />
          <Button appearance="primary" type="submit">
            Upload
          </Button>
        </div>
      </Field>
    </form>
  );
}
