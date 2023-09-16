import {indonesianFormat} from "@/helpers/date_formatter";
import {Timestamp} from "firebase/firestore";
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
    <div className='py-2 md:px-4'>
      <div className='flex flex-col md:flex-row mb-2 gap-2 items-start md:items-center'>
        <div className='grow'>
          <a href={`/from/${props.url}`} className='text-sm'>pagerayu.com/from/
            <span className='font-medium text-xl text-blue-500'>{props.url}</span>
          </a>
          <div className='flex gap-1 items-center'>
            <BiSolidUserCircle className='text-gray-400' />
            <p className='text-sm font-bold text-orange-500'>{props.data.customerName}</p>
          </div>
          <div className='flex gap-1 items-center'>
            <BiSolidChevronLeftCircle className='text-gray-400' />
            <p className='text-xs text-gray-400 font-medium'>Exp. {indonesianFormat(props.data.expiredDate.toMillis())}</p>
          </div>
        </div>
        <div className='flex gap-2'>
          {!props.data.paid && <button className='form-button-green'>Bayar</button>}
          <button className='form-button-orange'>Edit</button>
          <button className='form-button-gray'>Hapus</button>
        </div>
      </div>
      <hr />
    </div>
  );
}
