import {indonesianFormat} from "@/helpers/date-formatter";
import Link from "next/link";
import {BiBeer, BiComment, BiEdit, BiSolidChevronsUp, BiSolidCoffee, BiSolidCoupon, BiSolidHappyHeartEyes, BiSolidLeaf, BiTrash} from "react-icons/bi";
import {ToastLoadingContent} from "@/components/toast-loading-content";
import {toastOptions} from "@/components/toast-options";
import {toast} from "react-toastify";
import {GetInvitationData} from "@/repositories/client/invitation-repository";

export default function InvitationCard(props: GetInvitationData): JSX.Element {
  const onTrash = props.status >= 30;

  async function recoverOnClick() {
    const toastid = toast.loading(<ToastLoadingContent message="Memulihkan undangan" />, toastOptions);
    try {
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: "Berhasil memulihkan undangan",
          type: "success",
        },
      );
    } catch(err: any) {
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: err?.message ?? "Gagal memulihkan undangan",
          type: "error",
        },
      );
    }
  }

  async function deleteOnClick() {
    const toastid = toast.loading(<ToastLoadingContent message="Menghapus undangan" />, toastOptions);
    try {
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: "Berhasil menghapus undangan",
          type: "success",
        },
      );
    } catch(err: any) {
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: err?.message ?? "Gagal menghapus undangan",
          type: "error",
        },
      );
    }
  }

  return (
    <div className='hover:bg-primary-content/70 py-2 px-2 md:px-4 shadow-lg'>
      <div className='flex flex-col justify-between md:flex-row mb-2 gap-2 items-start md:items-center'>
        <div className='prose-sm flex flex-col'>
          <Link className="my-2" href={onTrash ? "" : `/from/${props.url}`}>pagerayu.com/from/
            <span className='font-medium text-2xl text-primary'>{props.url}</span>
          </Link>
          <div className='flex gap-1 items-center text-secondary'>
            <BiSolidHappyHeartEyes />
            <span className='font-bold'>{props.man} & {props.woman}</span>
          </div>
          <div className='flex gap-1 items-center text-accent'>
            <BiSolidLeaf />
            <span className='font-bold'>{props.theme_id}</span>
          </div>
          <div className='flex gap-1 items-center text-neutral/50'>
            <BiSolidCoupon />
            <span className='font-medium'>Exp. {indonesianFormat(Date.parse(props.expired_at))}</span>
          </div>
          <hr className="m-1" />
          {props.status > 20 ?
            <div className='flex gap-1 items-center text-success'>
              <BiSolidCoffee size={24} />
              <span className='font-bold text-base'>Lunas</span>
            </div> :
            <div className='flex gap-1 items-center text-error'>
              <BiBeer size={20} />
              <span className='font-bold text-base'>Belum bayar</span>
            </div>}
        </div>
        {!onTrash && <div className='flex gap-2'>
          <Link href={`comment/${props.url}`} className='but-accent'>
            <BiComment />
            <span>Komentar</span>
          </Link>
          <Link href={`edit/${props.url}`} className='but-secondary'>
            <BiEdit />
            <span>Edit</span>
          </Link>
          <button onClick={deleteOnClick} className='but-neutral'>
            <BiTrash />
            <span>Buang</span>
          </button>
        </div>}
        {onTrash && <button onClick={recoverOnClick} className='but-accent'>
          <BiSolidChevronsUp />
          <span>Pulihkan</span>
        </button>}
      </div>
    </div>
  );
}
