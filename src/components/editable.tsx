'use client';

import {FormEvent, useState} from "react";
import IconButton from "./icon-button";
import {BiCheck, BiEdit, BiExit} from "react-icons/bi";
import AutoTextarea from "./auto-textarea";

type Props = {
  defaultValue?: string,
  containerClassName?: string,
  className?: string,
  onSubmit?: (value?: string) => void,
  textarea?: boolean,
}

export default function EditableText(props: Props) {
  const [onEdit, setOnEdit] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    props.onSubmit?.(data.get("value") as string);
    setOnEdit(false);
  };

  return (
    <form id="container" onSubmit={onEdit ? onSubmit : undefined} className={`relative ${onEdit ? "flex flex-col gap-2 px-4 self-stretch" : ""} ${props.containerClassName}`}>
      {onEdit && <div className={`flex gap-2 text-white self-end`}>
        <IconButton type="submit" className="bg-teal-600 hover:bg-teal-400 px-1 min-h-7 h-7">
          <BiCheck />
        </IconButton>
        <IconButton onClick={() => setOnEdit(false)} className="bg-red-600 hover:bg-red-400 px-1 min-h-7 h-7">
          <BiExit />
        </IconButton>
      </div>}

      {onEdit && !props.textarea && <input className={`bg-white w-full px-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 ${props.className}`} defaultValue={props.defaultValue} required={true} disabled={!onEdit} name="value" />}

      {onEdit && props.textarea && <AutoTextarea className={`bg-white w-full px-4 rounded border border-gray-400 outline-1 outline-gray-800 ${props.className}`} defaultValue={props.defaultValue} required={true} disabled={!onEdit} name="value" />}

      {!onEdit && <p className={`${props.className}`}>{props.defaultValue}</p>}

      {!onEdit && <IconButton onClick={() => setOnEdit(true)} className="absolute text-white right-2 -top-2 bg-teal-600 hover:bg-teal-400 px-0.5 min-h-5 h-6">
        <BiEdit />
      </IconButton>}
    </form>
  );
}