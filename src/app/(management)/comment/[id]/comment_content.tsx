"use client";

import {ChatBubble} from "@/components/chat_bubble";
import {ToastLoadingContent} from "@/components/toast_loading_content";
import {toastOptions} from "@/components/toast_options";
import {deleteAllGreeting, deleteGreeting} from "@/helpers/firebase_setting";
import {useGreetingSnap} from "@/repositories/invitation_repo";
import {BiTrash} from "react-icons/bi";
import {toast} from "react-toastify";

type Props = {
  url: string,
  uid: string,
};

export default function CommentContent(props: Props) {
  const data = useGreetingSnap(props.url);

  async function onDelete(id: string) {
    const toastid = toast.loading(<ToastLoadingContent message="Menghapus ucapan" />, toastOptions);
    try {
      await deleteGreeting({
        greetingId: id,
        url: props.url,
      });
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: "Berhasil menghapus ucapan",
          type: "success",
        },
      );
    } catch (err: any) {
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

  async function onDeleteAll() {
    const toastid = toast.loading(<ToastLoadingContent message="Menghapus semua ucapan" />, toastOptions);
    try {
      await deleteAllGreeting({
        url: props.url,
      });
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: "Berhasil menghapus semua ucapan",
          type: "success",
        },
      );
    } catch (err: any) {
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: err?.message ?? "Gagal menghapus semua ucapan",
          type: "error",
        },
      );
    }
  }

  return (
    <div className="mb-20 flex flex-col">
      <div className='flex items-center p-4 justify-between'>
        <h1 className='grow text-xl font-bold'>Kelola Komentar {props.url}</h1>
        <button onClick={() => onDeleteAll()} className='but-accent'>
          <BiTrash />
          <span>Hapus Semua</span>
        </button>
      </div>
      <div className="divider m-0 mb-4" />

      {data.map((value, index) => {
        return (
          <div key={index} className="flex flex-col gap-2 hover:bg-primary-content/70 py-2 px-2 md:px-4 shadow-lg md:flex-row justify-between items-start md:items-center">
            <ChatBubble value={value} />
            <button onClick={() => onDelete(value.id)} className='but-neutral'>
              <BiTrash />
              <span>Hapus</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
