export function doubleNumber(value: number) {
  return value.toString().length == 1 ? `0${value}` : value.toString();
}

export function dayName(date: Date) {
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"];

  return days[date.getDay()];
}

export function dateOnlyFormatted(date: Date) {
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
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

  return `${dayName(date)}, ${day} ${months[month]} ${year}`;
}

export function dateOnlyFormattedShort(date: Date) {
  const dayOfWeek = date.getDay();
  const month = date.getMonth();
  const day = date.getDate();
  const year = date.getFullYear();
  const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  return `${days[dayOfWeek]}, ${day} ${months[month]} ${year}`;
}

export function timeOnlyFormated(date: Date) {
  const jam = doubleNumber(date.getHours());
  const menit = doubleNumber(date.getMinutes());
  return jam + ":" + menit;
}

export function indonesianFormat(date: Date) {
  return dateOnlyFormatted(date) + " " + timeOnlyFormated(date);
}

export function indonesianFormatShort(date: Date) {
  return dateOnlyFormattedShort(date) + " " + timeOnlyFormated(date);
}

export function timeHoursFromStamp(date: Date) {
  const hours = doubleNumber(date.getHours());
  const minutes = doubleNumber(date.getMinutes());
  const seconds = doubleNumber(date.getSeconds());

  return `${hours} : ${minutes} : ${seconds}`;
}

export function monthAndYear(date: Date) {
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

  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

export function inputDefaultValue(date: Date) {
  return `${date.getFullYear()}-${doubleNumber(date.getMonth() + 1)}-${doubleNumber(date.getDate())} ${doubleNumber(date.getHours())}:${doubleNumber(date.getMinutes())}`;
}