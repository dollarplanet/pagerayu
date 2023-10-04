import {indonesianFormat} from "@/helpers/date_formatter";
import {Timestamp} from "firebase/firestore";
import Link from "next/link";
import {BiSolidChevronLeftCircle, BiSolidUserCircle} from "react-icons/bi";

type Props = {
  data: {
    customerName: string,
    expiredDate: Timestamp,
    paid: boolean,
  };
  url: string;
};

export default function InvitationCard(props: Props): JSX.Element {
  return (
    <div className='hover:glass hover:bg-primary-content/70 py-2 md:px-4'>
      <div className='flex flex-col md:flex-row mb-2 gap-2 items-start md:items-center'>
        <div className='grow'>
          <a href={`/from/${props.url}`} className='text-sm'>pagerayu.com/from/
            <span className='font-medium text-xl text-primary'>{props.url}</span>
          </a>
          <div className='flex gap-1 items-center'>
            <BiSolidUserCircle className='text-neutral/50' />
            <p className='text-sm font-bold text-secondary'>{props.data.customerName}</p>
          </div>
          <div className='flex gap-1 items-center'>
            <BiSolidChevronLeftCircle className='text-neutral/50' />
            <p className='text-xs text-neutral/50 font-medium'>Exp. {indonesianFormat(props.data.expiredDate.toMillis())}</p>
          </div>
        </div>
        <div className='flex gap-2'>
          {!props.data.paid && <button className='btn btn-accent'>Bayar</button>}
          <Link href={`edit/${props.url}`} className='btn btn-secondary'>Edit</Link>
          <button className='btn btn-neutral'>Hapus</button>
        </div>
      </div>
      <hr />
    </div>
  );
}
