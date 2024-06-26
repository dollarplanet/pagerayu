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
    if(status == STATUS.PAID) {
      if(dayLeft > 7) {
        return <p>Aktif sampai {dateOnlyFormatted(expiredAt.getTime())}</p>;
      } else if((dayLeft > 1) && (dayLeft <= 7)) {
        return <p>Aktif sampai {dayLeft} hari kedepan</p>;
      } else if((dayLeft == 1) && (!sameDay)) {
        return <p>Aktif sampai besok</p>;
      } else {
        return <p>Masa aktif berakhir hari ini</p>;
      }
    } else {
      if(dayLeft > 1) {
        return <p>Kadaluarsa {dayLeft} hari lagi</p>;
      } else if((dayLeft == 1) && (!sameDay)) {
        return <p>Kadaluarsa besok</p>;
      } else if((dayLeft == 1) && sameDay) {
        return <p>Kadaluarsa hari ini</p>;
      } else if((dayLeft < 1) && (dayLeft >= -5)) {
        return <p>Otomatis dihapus dalam {dayLeft + 7} hari</p>;
      } else if(dayLeft == -6) {
        return <p>Otomatis dihapus besok</p>;
      } else {
        return <p>Otomatis dihapus hari ini</p>;
      }
    }
  };

  return (
    <div className={`text-xs ${color}`}>
      <TheText />
    </div>
  );
}