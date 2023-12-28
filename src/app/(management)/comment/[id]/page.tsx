"use client";

import { ChatBubble } from "@/components/chat-bubble";
import { ToastLoadingContent } from "@/components/toast-loading-content";
import { toastOptions } from "@/components/toast-options";
import { deleteGreeting, useGreetingSnap } from "@/repositories/client/invitation-repo";
import { BiTrash } from "react-icons/bi";
import { toast } from "react-toastify";

type Props = {
  params: any;
};

export default function CommentPage ( props: Props ) {
  const data = useGreetingSnap( props.params.id );

  async function onDelete ( id: string ) {
    const toastid = toast.loading( <ToastLoadingContent message="Menghapus ucapan" />, toastOptions );
    try {
      await deleteGreeting( {
        id: id,
        url: props.params.id,
      } );
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: "Berhasil menghapus ucapan",
          type: "success",
        },
      );
    } catch ( err: any ) {
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: err?.message ?? "Gagal menghapus ucapan",
          type: "error",
        },
      );
    }
  }


  return (
    <div className="mb-20 flex flex-col">
      <div className='p-4'>
        <h1 className='grow text-xl font-bold'>Kelola Komentar { props.params.id }</h1>
      </div>
      <div className="divider m-0 mb-4" />

      { data.map( ( value, index ) => {
        return (
          <div key={ index } className="flex flex-col gap-2 hover:bg-primary-content/70 py-2 px-2 md:px-4 shadow-lg md:flex-row justify-between items-start md:items-center">
            <ChatBubble value={ value } />
            <button onClick={ () => onDelete( value.id ?? "" ) } className='but-neutral'>
              <BiTrash />
              <span>Hapus</span>
            </button>
          </div>
        );
      } ) }
    </div>
  );
}
