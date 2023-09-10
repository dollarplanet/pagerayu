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

export function timeOnlyFormated(raw: number) {
  const date = new Date(raw);
  const jam = doubleNumber(date.getHours());
  const menit = doubleNumber(date.getMinutes());
  return jam + ":" + menit;
}

export function indonesianFormat(raw: number) {
  return dateOnlyFormated(raw) + " " + timeOnlyFormated(raw);
}
