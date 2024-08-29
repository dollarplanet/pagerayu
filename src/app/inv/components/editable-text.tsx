'use client';
import {FormEvent, useContext, useEffect, useState} from "react";
import IconButton from "@/components/icon-button";
import {BiEdit} from "react-icons/bi";
import AutoTextarea from "@/components/auto-textarea";
import Spinner from "@/components/spinner";
import updateInvitationAction from "@/app/inv/actions/update-invitation-action";
import Button from "@/components/button";
import {CoverContext} from "../context/cover-context";

export type EditableProps = {
  children?: string | null,
  containerClassName?: string,
  name: string,
  url: string,
  className?: string,
  textarea?: boolean,
  onCover?: boolean,
}

export default function(props: EditableProps) {
  const [onEdit, setOnEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const {setEditOnCover} = useContext(CoverContext)!;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!onEdit) return;
    const data = new FormData(e.currentTarget);

    try {
      setLoading(true);
      await updateInvitationAction({
        url: props.url,
        key: props.name,
        value: data.get("value"),
      });
    } finally {
      setLoading(false);
    }
  };

  const disableEdit = () => {
    setOnEdit(false);
    setEditOnCover(false);
  };

  const enableEdit = () => {
    setOnEdit(true);
    setEditOnCover(props.onCover ?? false);
  };

  useEffect(() => {
    if(!loading) {
      setOnEdit(false);
    }
  }, [loading]);

  return (
    <div>
      <div className={`z-10 relative ${props.containerClassName}`}>
        <p className={`${props.className}`}>{props.children}</p>
        {!onEdit && <IconButton onClick={enableEdit} className="z-20 absolute flex items-center justify-center !p-0 text-black right-0 -top-2 !bg-white shadow-sm shadow-black px-0.5 !rounded-full !max-h-8 !min-h-8 !min-w-8 !max-w-8">
          <BiEdit size={18}/>
        </IconButton>}
      </div>

      {onEdit && <div onClick={disableEdit} className="fixed top-0 left-0 w-full h-full bg-black/50 z-[1000000] flex items-center justify-center p-4">
        <form onSubmit={onSubmit} id="container" onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-white p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-black w-full max-w-lg">
          <h3 className="font-bold text-lg">Edit Konten</h3>
          {!props.textarea && <input className="bg-white text-black w-full px-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800" defaultValue={props.children ?? undefined} required={true} disabled={!onEdit} name="value" />}
          {props.textarea && <AutoTextarea className="bg-white text-black w-full px-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800" defaultValue={props.children ?? undefined} required={true} disabled={!onEdit} name="value" />}
          <div className="flex gap-2 self-end">
            {!loading && <Button type="button" onClick={disableEdit} className="!bg-red-600 hover:!bg-red-400">Batal</Button>}
            {!loading && <Button type="submit" form="container">Simpan</Button>}
            {loading && <IconButton type="submit" className="bg-gray-400 z-20">
              <Spinner className="p-2" />
            </IconButton>}
          </div>
        </form>
      </div>}
    </div>
  );
}