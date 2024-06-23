'use client';

import {FormEvent, useState} from "react";
import IconButton from "./icon-button";
import {BiCheck, BiEdit, BiExit} from "react-icons/bi";
import AutoTextarea from "./auto-textarea";

export type EditableProps = {
  children?: string | null,
  containerClassName?: string,
  className?: string,
  onSubmit?: (value?: string) => void,
  textarea?: boolean,
}

export default function(props: EditableProps) {
  const [onEdit, setOnEdit] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    props.onSubmit?.(data.get("value") as string);
    setOnEdit(false);
  };

  return (
    <form id="container" onSubmit={onEdit ? onSubmit : undefined} className={`z-10 relative ${onEdit ? "flex flex-col gap-2 px-4 self-stretch" : ""} ${props.containerClassName}`}>
      {onEdit && <div className={`flex gap-2 text-white self-end`}>
        <IconButton type="submit" className="bg-teal-600 hover:bg-teal-400 opacity-80 z-20">
          <BiCheck />
        </IconButton>
        <IconButton onClick={() => setOnEdit(false)} className="bg-red-600 hover:bg-red-400 opacity-80 z-20">
          <BiExit />
        </IconButton>
      </div>}

      {onEdit && !props.textarea && <input className={`bg-white w-full px-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 ${props.className}`} defaultValue={props.children ?? undefined} required={true} disabled={!onEdit} name="value" />}

      {onEdit && props.textarea && <AutoTextarea className={`bg-white w-full px-4 rounded border border-gray-400 outline-1 outline-gray-800 ${props.className}`} defaultValue={props.children ?? undefined} required={true} disabled={!onEdit} name="value" />}

      {!onEdit && <p className={`${props.className}`}>{props.children}</p>}

      {!onEdit && <IconButton onClick={() => setOnEdit(true)} className="opacity-80 z-20 absolute text-white right-0 -top-2 bg-teal-600 hover:bg-teal-400 px-0.5 min-h-5 h-6">
        <BiEdit />
      </IconButton>}
    </form>
  );
}