import InputErrorMessage from "@/components/input_error_message";
import {notEmpty} from "@/helpers/validators";
import {GPSLoc} from "@/models/informasi";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  name: string,
  children?: GPSLoc,
  formHook: UseFormReturn<FieldValues, any, undefined>,
  errorLat?: string,
  errorLong?: string,
};

export function GPSInput(props: Props): JSX.Element {
  return (
    <div className="flex flex-col">
      <div className="flex text-accent gap-1 items-center">
        <label className="label text-sm p-0 m-0 my-1">{props.label}</label>
      </div>

      <div className="join">
        <div className="min-w-[110px] join-item text-center bg-neutral text-neutral-content px-4 flex items-center">
          Latitude
        </div>
        <input
          {...props.formHook.register(`${props.name}.latitude`, {valueAsNumber: true, validate: notEmpty})}
          className="join-item"
          type="number"
          defaultValue={props.children?.latitude} />
      </div>
      {props.errorLat && <InputErrorMessage>{props.errorLat}</InputErrorMessage>}

      <div className="join  mt-2">
        <div className="min-w-[110px] join-item text-center bg-neutral text-neutral-content px-4 flex items-center">
          Longitude
        </div>
        <input
          {...props.formHook.register(`${props.name}.longitude`, {valueAsNumber: true, validate: notEmpty})}
          className="join-item"
          type="number"
          defaultValue={props.children?.longitude} />
      </div>
      {props.errorLong && <InputErrorMessage>{props.errorLong}</InputErrorMessage>}
    </div>
  );
}
