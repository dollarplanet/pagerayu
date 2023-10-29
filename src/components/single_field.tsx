import {Button, Field, Input} from "@fluentui/react-components";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  registerName: string,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  hint?: string,
  buttonLabel?: string,
  formId?: string,
  placeholder?: string,
  onSubmit?: (data: any) => void,
  validate?: any,
};

export function SingleField(props: Props) {
  return (
    <form autoComplete="off" id={props.formId} onSubmit={props.formHook.handleSubmit((data) => props.onSubmit?.(data))}>
      <Field
        className="w-full"
        label={props.label}
        validationMessage={props.formHook.formState.errors[props.registerName]?.message as any}
        hint={props.hint}>

        <div className="flex flex-col md:flex-row gap-2">
          <Input
            className="w-full max-w-md"
            placeholder={props.placeholder}
            {...props.formHook.register(props.registerName, {validate: props.validate})} />

          <Button
            className="max-w-min"
            formTarget={props.formId}
            type="submit"
            appearance="primary">{props.buttonLabel ?? "Submit"}</Button>

        </div>
      </Field>
    </form>
  );
}
