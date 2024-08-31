import {useContext} from "react";
import {BiEdit} from "react-icons/bi";
import {CoverFormModalContext} from "../context/cover-form-modal-context";

type Props ={
  url: string
}

export default function(props: Props) {
  const {openModal} = useContext(CoverFormModalContext)!;

  return (
    <div onClick={() => openModal({
      url: props.url,
    })} className="absolute cursor-pointer z-50 top-8 left-0 flex gap-2 items-center rounded-r-full px-4 py-2 bg-white shadow-sm">
      <p>Ganti Sampul</p>
      <BiEdit size={18} />
    </div>
  );
}