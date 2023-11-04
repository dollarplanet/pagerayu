import Image from "next/image";
import {PhotoInput, PhotoInputProps} from "@/app/(management)/edit/[id]/photo_input";

type Props = {
  src?: string,
};

export function PhotoInputThumbed(props: Props & PhotoInputProps) {
  return (
    <div className="mb-4 flex flex-col md:flex-row md:gap-4">
      <Image
        src={props.src ?? ""}
        width={200}
        height={200}
        alt="image"
        className="w-32 h-32 object-cover rounded-lg m-0"
      />
      <PhotoInput formHook={props.formHook} label={props.label} onSubmit={props.onSubmit} />
    </div>
  );
}
