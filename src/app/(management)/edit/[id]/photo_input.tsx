import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  onSubmit: (data: any) => void,
};

export function PhotoInput(props: Props) {
  return (
    <form className="mt-6" onSubmit={props.formHook.handleSubmit(props.onSubmit)}>
      <label className="label text-accent text-sm p-0 m-0">{props.label}</label>

      <input type="file" accept="image/*" {...props.formHook.register("picture")} />

      <button type="submit" className="mt-2 btn btn-secondary bg-secondary text-secondary-content glass">
        Upload
      </button>
    </form>
  );
}
