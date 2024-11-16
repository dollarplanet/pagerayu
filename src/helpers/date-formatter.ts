import {Timezone} from "@prisma/client";
import {timezoneCode} from "./utils";

export function doubleNumber(value: number) {
  return value.toString().length === 1 ? `0${value}` : value.toString();
}

export function currentIndonesianTimzone(): Timezone {
  const date = new Date();
  const diff = date.getTimezoneOffset() / 60;

  if (diff === 9) {
    return "WIT";
  } else if (diff === 8) {
    return "WITA";
  } else {
    return "WIB";
  }
}

export function dayNameRel(date: Date, timezone: Timezone) {
  return Intl.DateTimeFormat("id-ID", {timeZone: timezoneCode[timezone], dateStyle: "full"}).format(date).split(",")[0].trim();
}

export function dateOnlyFormatted(date: Date) {
  return Intl.DateTimeFormat("id-ID", {dateStyle: "full"}).format(date);
}

export function dateOnlyFormattedRel(date: Date, timezone: Timezone) {
  return Intl.DateTimeFormat("id-ID", {timeZone: timezoneCode[timezone], dateStyle: "full"}).format(date);
}

export function timeOnlyRel(date: Date, timezone: Timezone) {
  return Intl.DateTimeFormat("id-ID", {timeZone: timezoneCode[timezone], timeStyle: "short"}).format(date);
}

export function indonesianFormat(date: Date) {
  return Intl.DateTimeFormat("id-ID", {dateStyle: "medium", timeStyle: "short"}).format(date);
}

export function monthAndYearRel(date: Date, timezone: Timezone) {
  return Intl.DateTimeFormat("id-ID", {timeZone: timezoneCode[timezone], dateStyle: "long"}).format(date).split(" ").splice(1, 3).join(" ");
}

export function inputDefaultValue(date: Date) {
  return `${date.getFullYear()}-${doubleNumber(date.getMonth() + 1)}-${doubleNumber(date.getDate())} ${doubleNumber(date.getHours())}:${doubleNumber(date.getMinutes())}`;
}

export function dateRel(date: Date, timezone: Timezone) {
  return Intl.DateTimeFormat("id-ID", {timeZone: timezoneCode[timezone], day: "numeric"}).format(date);
}