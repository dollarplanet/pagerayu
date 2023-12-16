import {FieldValues, UseFormReturn} from "react-hook-form";

export type PhotoInputProps = {
  label: string,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  onSubmit: (data: any) => void,
};

export function PhotoInput(props: PhotoInputProps) {
  return (
    <form className="grow" onSubmit={props.formHook.handleSubmit(props.onSubmit)}>
      <label className="label text-accent text-sm p-0 m-0 my-1">{props.label}</label>

      <input type="file" accept="image/*" {...props.formHook.register("picture")} />

      <button type="submit" className="mt-2 but-secondary">
        Upload
      </button>
    </form>
  );
}
