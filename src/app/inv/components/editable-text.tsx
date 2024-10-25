'use client';

import {useContext} from "react";
import {IconButton} from "@/components/icon-button";
import {EditorModalContext} from "../context/editor-modal-context";
import {PiPenNibDuotone} from "react-icons/pi";

export type EditableProps = {
  children?: string | null,
  containerClassName?: string,
  name: string,
  url: string,
  className?: string,
  textarea?: boolean,
  leftSide?: boolean,
}

export function EditableText(props: EditableProps) {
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
        <IconButton onClick={openEditor} className={`z-20 absolute flex items-center justify-center !p-0 text-black ${props.leftSide ? "left-0" : "right-0"} -top-2 !bg-white/50 backdrop-blur px-0.5 !rounded-full !max-h-8 !min-h-8 !min-w-8 !max-w-8`}>
          <PiPenNibDuotone size={18} />
        </IconButton>
      </div>
    </div>
  );
}