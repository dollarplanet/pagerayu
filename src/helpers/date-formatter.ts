export function doubleNumber(value: number) {
  return value.toString().length == 1 ? `0${value}` : value.toString();
}

export function dateOnlyFormatted(timestamp: number) {
  const date = new Date(timestamp);
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"];
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  return `${days[date.getDay()]}, ${day} ${months[month]} ${year}`;
}

export function dateOnlyFormattedShort(timestamp: number) {
  const date = new Date(timestamp);
  const dayOfWeek = date.getDay();
  const month = date.getMonth();
  const day = date.getDate();
  const year = date.getFullYear();
  const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  return `${days[dayOfWeek]}, ${day} ${months[month]} ${year}`;
}

export function timeOnlyFormated(raw: number) {
  const date = new Date(raw);
  const jam = doubleNumber(date.getHours());
  const menit = doubleNumber(date.getMinutes());
  return jam + ":" + menit;
}

export function indonesianFormat(raw: number) {
  return dateOnlyFormatted(raw) + " " + timeOnlyFormated(raw);
}

export function indonesianFormatShort(raw: number) {
  return dateOnlyFormattedShort(raw) + " " + timeOnlyFormated(raw);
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
