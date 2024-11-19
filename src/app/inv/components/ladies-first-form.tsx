import {toast} from "react-hot-toast";
import {updateInvitationAction} from "../actions/update-invitation-action";
import {ChangeEvent} from "react";

type Props = {
  url: string;
  defaultChecked?: boolean;
}

export function LadiesFirstForm(props: Props) {

  const onChange = async (e: ChangeEvent<HTMLInputElement>) => {
    try {
      await updateInvitationAction({
        url: props.url,
        key: "ladiesFirst",
        value: e.target.checked,
      });
      toast.success("Perubahan berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan data");
    }
  };

  return (
    <label htmlFor="ladies-first" className="absolute cursor-pointer z-50 top-20 left-0 flex gap-2 items-center rounded-r-full px-4 py-2 font-semibold bg-white/50 backdrop-blur shadow-sm">
      <p>Wanita dulu</p>
      <input onChange={onChange} id="ladies-first" type="checkbox" defaultChecked={props.defaultChecked} className="hidden peer"></input>
      <div className="relative w-7 h-4 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"/>
    </label>
  );
}