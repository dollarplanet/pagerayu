import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  name: string,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  default?: boolean,
};

export function ToggleInput(props: Props): JSX.Element {
  return (
    <div className="form-control">
      <label className="label cursor-pointer">
        <span className="label-text">{props.label}</span>
        <input {...props.formHook.register(props.name, {valueAsNumber: true})}
          type="checkbox" className="toggle toggle-accent" defaultChecked={props.default} />
      </label>
    </div>
  );
}
