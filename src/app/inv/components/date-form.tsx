import {useContext} from "react";
import {DateModalContext} from "../context/date-modal-context";
import {inputDefaultValue} from "@/helpers/date-formatter";
import {PiCalendarDuotone} from "react-icons/pi";
import {Timezone} from "@prisma/client";

type Props = {
  url: string;
  field: "contract" | "reception";
  defaultValue: Date;
  defaultTimezone: Timezone;
}

export function DateForm(props: Props) {
  const {openModal} = useContext(DateModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
      field: props.field,
      defaultValue: inputDefaultValue(props.defaultValue),
      defaultTimezone: props.defaultTimezone,
    })} className="absolute text-black cursor-pointer z-[5000] top-8 right-0 flex gap-2 items-center rounded-l-full px-4 py-2 bg-white/50 backdrop-blur shadow-sm font-semibold">
      <PiCalendarDuotone size={18} />
      <p>Ganti Tanggal</p>
    </div>
  );
}