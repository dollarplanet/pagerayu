import { STATUS } from "@/helpers/status";
import dayjs from "dayjs";

type Props = {
  status: number,
  expiredAt: Date,
}

function paidText(expiredAt: Date): string {
  if (dayjs().isSame(expiredAt, "day")) {
    return "Masa aktif berakhir hari ini";
  }

  const diff = dayjs(expiredAt).diff(dayjs(), "day");

  if (diff < 1) {
    return "Otomatis dihapus hari ini";
  }

  if (diff === 1) {
    return "Aktif sampai besok";
  }

  if (diff <= 7) {
    return `Aktif sampai ${diff} hari kedepan`;
  }

  return `Aktif sampai ${dayjs(expiredAt).locale("id").format("DD MMMM YYYY")}`;
}

function unpaidText(expiredAt: Date): string {
  const diff = dayjs(expiredAt).diff(dayjs(), "day");

  if (diff <= -7) {
    return "Otomatis dihapus hari ini";
  }

  if (diff === -6) {
    return "Otomatis dihapus besok";
  }

  if (diff < 1) {
    return `Otomatis dihapus dalam ${diff + 6} hari`;
  }

  if (dayjs().isSame(expiredAt, "day")) {
    return "Kadaluarsa hari ini";
  }

  if (diff === 1) {
    return "Kadaluarsa besok";
  }

  return `Kadaluarsa ${diff} hari lagi`;
}

export function DaysRemainText({ status, expiredAt }: Props) {
  let text = "";
  let color = "";

  switch (status) {
    case STATUS.WAITPAYMENT:
      color = "text-orange-600";
      break;
    case STATUS.UNPAID:
      color = "text-red-600";
      break;
    case STATUS.PAID:
      color = "text-green-600";
      break;
  }

  if (status === STATUS.PAID) {
    text = paidText(expiredAt);
  } else {
    text = unpaidText(expiredAt);
  }

  return (
    <div className={`text-xs ${color}`}>
      <p>{text}</p>
    </div>
  );
}