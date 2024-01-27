function doubleNumber(value: number) {
  return value.toString().length == 1 ? `0${value}` : value.toString();
}

export function dateOnlyFormated(raw: number) {
  const date = new Date(raw);

  const tahun = date.getFullYear();
  const bulanNum = date.getMonth();
  const tanggal = date.getDate();
  const hariNum = date.getDay();
  let hari = "Senin";
  let bulan = "Januari";
  switch (hariNum) {
  case 0: hari = "Minggu"; break;
  case 1: hari = "Senin"; break;
  case 2: hari = "Selasa"; break;
  case 3: hari = "Rabu"; break;
  case 4: hari = "Kamis"; break;
  case 5: hari = "Jum'at"; break;
  case 6: hari = "Sabtu"; break;
  }
  switch (bulanNum) {
  case 0: bulan = "Januari"; break;
  case 1: bulan = "Februari"; break;
  case 2: bulan = "Maret"; break;
  case 3: bulan = "April"; break;
  case 4: bulan = "Mei"; break;
  case 5: bulan = "Juni"; break;
  case 6: bulan = "Juli"; break;
  case 7: bulan = "Agustus"; break;
  case 8: bulan = "September"; break;
  case 9: bulan = "Oktober"; break;
  case 10: bulan = "November"; break;
  case 11: bulan = "Desember"; break;
  }
  return hari + ", " + tanggal + " " + bulan + " " + tahun;
}

export function dateOnlyFormatedShorted(raw: number) {
  const date = new Date(raw);

  const tahun = date.getFullYear();
  const bulanNum = date.getMonth();
  const tanggal = date.getDate();
  const hariNum = date.getDay();
  let hari = "Senin";
  let bulan = "Januari";
  switch (hariNum) {
  case 0: hari = "Min"; break;
  case 1: hari = "Sen"; break;
  case 2: hari = "Sel"; break;
  case 3: hari = "Rab"; break;
  case 4: hari = "Kam"; break;
  case 5: hari = "Jum"; break;
  case 6: hari = "Sab"; break;
  }
  switch (bulanNum) {
  case 0: bulan = "Jan"; break;
  case 1: bulan = "Feb"; break;
  case 2: bulan = "Mar"; break;
  case 3: bulan = "Apr"; break;
  case 4: bulan = "Mei"; break;
  case 5: bulan = "Jun"; break;
  case 6: bulan = "Jul"; break;
  case 7: bulan = "Agu"; break;
  case 8: bulan = "Sep"; break;
  case 9: bulan = "Okt"; break;
  case 10: bulan = "Nov"; break;
  case 11: bulan = "Des"; break;
  }
  return hari + ", " + tanggal + " " + bulan + " " + tahun;
}

export function timeOnlyFormated(raw: number) {
  const date = new Date(raw);
  const jam = doubleNumber(date.getHours());
  const menit = doubleNumber(date.getMinutes());
  return jam + ":" + menit;
}

export function indonesianFormat(raw: number) {
  return dateOnlyFormated(raw) + " " + timeOnlyFormated(raw);
}

export function indonesianFormatShorted(raw: number) {
  return dateOnlyFormatedShorted(raw) + " " + timeOnlyFormated(raw);
}

export function timeHoursFromStamp(raw: number) {
  const date = new Date(raw);
  const hours = doubleNumber(date.getHours());
  const minutes = doubleNumber(date.getMinutes());
  const seconds = doubleNumber(date.getSeconds());

  return `${hours} : ${minutes} : ${seconds}`;
}

export function toISOLocal(raw: number) {
  const date = new Date(raw);
  const hours = doubleNumber(date.getHours());
  const minutes = doubleNumber(date.getMinutes());
  const seconds = doubleNumber(date.getSeconds());
  const day = doubleNumber(date.getDate());
  const month = doubleNumber(date.getMonth() + 1);
  const year = date.getFullYear();

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
}

export function toViewFormat(raw: string | null | undefined) {
  return toISOLocal(Date.parse(raw ?? "")).substring(0, 19);
}

export function toViewFromDate(raw: Date | null | undefined) {
  return toISOLocal(raw?.getTime() ?? Date.parse("")).substring(0, 19);
}
