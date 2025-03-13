import { IconButton } from "@/components/icon-button";
import { STATUS } from "@/helpers/status";
import Link from "next/link";
import { BiCart, BiCheckCircle, BiEdit, BiSolidCreditCardAlt, BiTrash, BiWindowOpen } from "react-icons/bi";

type Props = {
  status: number;
  url: string;
}


export function ActionSide(props: Props) {
  return (
    <div className="flex gap-1 items-stretch max-h-6">
      {(props.status === STATUS.UNPAID) && <Link prefetch={false} href="/checkout">
        <IconButton className="!max-h-6 !min-h-6 !text-red-600">
          <BiCart />
        </IconButton>
      </Link>}
      {(props.status === STATUS.WAITPAYMENT) && <Link prefetch={false} href="/transaction">
        <IconButton className="!max-h-6 !min-h-6 !text-orange-600">
          <BiSolidCreditCardAlt />
        </IconButton>
      </Link>}
      {(props.status === STATUS.PAID) && <IconButton className="!max-h-6 !min-h-6 !text-green-600">
        <BiCheckCircle />
      </IconButton>}
      {(props.status !== STATUS.WAITPAYMENT) && <Link scroll={false} prefetch={false} href={`/invitation/remove?url=${props.url}`}>
        <IconButton className="!max-h-6 !min-h-6">
          <BiTrash />
        </IconButton>
      </Link>}
      <Link className="flex gap-0 rounded-full bg-gray-200 pr-2 text-sm justify-center items-center font-medium" prefetch={false} href={`/inv/${props.url}?edit=on`}>
        <IconButton className="!max-h-6 !min-h-6">
          <BiEdit />
        </IconButton>
        <p>Edit</p>
      </Link>
      <Link prefetch={false} href={`/inv/${props.url}`}>
        <IconButton className="!max-h-6 !min-h-6">
          <BiWindowOpen />
        </IconButton>
      </Link>
    </div>
  );
}