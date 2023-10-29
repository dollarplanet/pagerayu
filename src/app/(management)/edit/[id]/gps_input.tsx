import {GPSLoc} from "@/models/informasi";
import {Field, Input, Label} from "@fluentui/react-components";
import {FieldValues, UseFormReturn} from "react-hook-form";

type Props = {
  label: string,
  name: string,
  children?: GPSLoc,
  formHook: UseFormReturn<FieldValues, any, undefined>,
};

export function GPSInput(props: Props): JSX.Element {
  // return (
  //   <div className="mb-4 flex flex-col">
  //     <div className="flex text-accent gap-1 items-center">
  //       <label className="label text-sm p-0 m-0">{props.label}</label>
  //     </div>

  //     <div className="join mb-2">
  //       <div className="min-w-[110px] join-item text-center bg-neutral text-neutral-content px-4 flex items-center">
  //         Latitude
  //       </div>
  //       <input
  //         {...props.formHook.register(`${props.name}.latitude`, {valueAsNumber: true})}
  //         className="join-item"
  //         type="number"
  //         defaultValue={props.children?.latitude} />
  //     </div>

  //     <div className="join">
  //       <div className="min-w-[110px] join-item text-center bg-neutral text-neutral-content px-4 flex items-center">
  //         Longitude
  //       </div>
  //       <input
  //         {...props.formHook.register(`${props.name}.longitude`, {valueAsNumber: true})}
  //         className="join-item"
  //         type="number"
  //         defaultValue={props.children?.longitude} />
  //     </div>
  //   </div>
  // );

  return (
    <Field>
      <Label className="font-semibold text-sm">{props.label}</Label>
      <Input
        {...props.formHook.register(`${props.name}.latitude`, {valueAsNumber: true})}
        className="mb-2"
        type="number"
        defaultValue={props.children?.latitude.toString()}
        contentBefore={<Label className="w-20 text-xs font-semibold">Latitude :</Label>} />
      <Input
        {...props.formHook.register(`${props.name}.longitude`, {valueAsNumber: true})}
        type="number"
        defaultValue={props.children?.longitude.toString()}
        contentBefore={<Label className="w-20 text-xs font-semibold">Longitude :</Label>} />
    </Field>
  );
}
