import {dateOnlyFormatted} from "@/helpers/date-formatter";
import {STATUS} from "@/helpers/status";

type Props = {
  status: number,
  expiredAt: Date,
}

export default function({status, expiredAt}: Props) {
  const timeDiff = expiredAt.getTime() - (new Date()).getTime();
  const dayLeft = Math.ceil(timeDiff / 86400000);
  const sameDay = expiredAt.getDate() == ((new Date()).getDate());

  const sameDayAdded = (new Date(expiredAt.getTime() + (86400000 * 30))).getDate() == (new Date()).getDate();

  let color = "text-orange-600";

  switch(status) {
    case STATUS.WAITPAYMENT:
      color = "text-orange-600";
      break;
    case STATUS.UNPAID:
      color = "text-red-600";
      break;
    case STATUS.UNPAIDEXPIRED:
      color = "text-red-600";
      break;
    case STATUS.PAID:
      color = "text-green-600";
      break;
  }

  const TheText = () => {
    if((status != STATUS.PAID) && (timeDiff < 0) && (timeDiff >= (86400000 * -28))) {
      return <p>Otomatis dihapus {dayLeft + 30} hari lagi</p>;
    } else if((status != STATUS.PAID) && (!sameDayAdded) && (timeDiff < (86400000 * -28)) && (timeDiff >= (86400000 * -30))) {
      return <p>Otomatis dihapus besok</p>;
    } else if((status != STATUS.PAID) && (timeDiff < (86400000 * -29))) {
      return <p>Otomatis dihapus hari ini</p>;
    } else if((status != STATUS.PAID) && (sameDay) && (timeDiff > 0) && (timeDiff < 86400000)) {
      return <p>Akan kadaluarsa hari ini</p>;
    } else if((status != STATUS.PAID) && (!sameDay) && (timeDiff > 0) && (timeDiff < (86400000 * 2))) {
      return <p>Akan kadaluarsa besok</p>;
    } else if((status != STATUS.PAID) && (timeDiff >= (86400000 * 2))) {
      return <p>Kadaluarsa dalam {dayLeft} hari</p>;
    } else if((status == STATUS.PAID) && sameDay && (timeDiff < 86400000)) {
      return <p>Aktif sampai hari ini</p>;
    } else if((status == STATUS.PAID) && (!sameDay) && (timeDiff > 0) && (timeDiff < (86400000 * 2))) {
      return <p>Aktif sampai besok</p>;
    } else if((status == STATUS.PAID) && (timeDiff >= (86400000 * 2)) && (timeDiff < (86400000 * 30))) {
      return <p>Aktif sampai {dayLeft} hari kedepan</p>;
    } else if((status == STATUS.PAID) && (timeDiff >= (86400000 * 30))) {
      return <p>Aktif sampai {dateOnlyFormatted(expiredAt.getTime())}</p>;
    } else {
      return null;
    }
  };

  return (
    <div className={`text-xs ${color}`}>
      <TheText />
    </div>
  );
}