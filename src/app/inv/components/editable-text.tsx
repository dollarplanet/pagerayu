'use client';

import {useContext} from "react";
import IconButton from "@/components/icon-button";
import {BiEdit} from "react-icons/bi";
import {EditorModalContext} from "../context/editor-modal-context";

export type EditableProps = {
  children?: string | null,
  containerClassName?: string,
  name: string,
  url: string,
  className?: string,
  textarea?: boolean,
  leftSide?: boolean,
}

export default function(props: EditableProps) {
  const {openModal} = useContext(EditorModalContext)!;

  const openEditor = () => {
    openModal({
      field: props.name,
      type: props.textarea ? "textarea" : "text",
      url: props.url,
      defaultValue: props.children ?? undefined,
    });
  };

  return (
    <div>
      <div className={`z-10 relative ${props.containerClassName}`}>
        <p className={`${props.className}`}>{props.children}</p>
        <IconButton onClick={openEditor} className={`z-20 absolute flex items-center justify-center !p-0 text-black ${props.leftSide ? "left-0" : "right-0"} -top-2 !bg-white shadow-sm shadow-black px-0.5 !rounded-full !max-h-8 !min-h-8 !min-w-8 !max-w-8`}>
          <BiEdit size={18} />
        </IconButton>
      </div>
    </div>
  );
}