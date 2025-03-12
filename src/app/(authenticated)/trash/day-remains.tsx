import { STATUS } from "@/helpers/status";
import dayjs from "dayjs";

type Props = {
  status: number;
  expiredAt: Date;
  trashedAt: Date | null;
}

export function DayRemains(props: Props) {
  let threshold = dayjs();
  const trashedAdded = dayjs(props.trashedAt).add(7, "day");

  if (props.status < STATUS.PAID) {
    const expiredAdded = dayjs(props.expiredAt).add(7, "day");
    threshold = trashedAdded.isBefore(expiredAdded) ? trashedAdded : expiredAdded;
  } else {
    threshold = trashedAdded.isBefore(props.expiredAt) ? trashedAdded : dayjs(props.expiredAt);
  }

  if (threshold.diff(dayjs(), "day") === 1) {
    return <p>Otomatis dihapus besok</p>;
  }

  if (dayjs().isBefore(threshold, "day")) {
    return <p>Otomatis dihapus {dayjs(threshold).diff(dayjs(), "day")} hari lagi</p>;
  }

  return <p>Otomatis dihapus hari ini</p>;
}