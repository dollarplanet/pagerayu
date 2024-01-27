import {toViewFormat, toViewFromDate} from "@/helpers/date-formatter";

export type ArrayElement<ArrayType extends readonly unknown[] | null> = 
  ArrayType extends readonly (infer ElementType)[] ? ElementType : never;

export function uniqueNameMaker() {
  return Date.now().toString() + Math.floor(Math.random() * 100).toString();
}

export function errorTranslate(err: any) {
  const str = err.message;

  switch(str) {
    case "Email already used":
      return "Email sudah digunakan";
    case "Email not confirmed":
      return "Email belum dikonfirmasi";
    case "Email rate limit exceeded":
      return "Perminataan terlalu banyak";
    case "For security purposes, you can only request this once every 60 seconds":
      return "Untuk alasan keamanan, anda hanya dapat melakukan permintaan setiap 60 detik";
    case "Auth session missing!":
      return "Permintaan ditolak karena autentikasi salah";
    case "Invalid login credentials":
      return "Email atau password salah";
    default:
      return str;
  }
}

export const accessLibrary = new Map([
  ["/trash", ["seller"]],
  ["/dashboard", ["owner", "seller", "admin", null]],
  ["/catalog", ["owner", "seller", "admin", null]],
  ["/checkout", ["seller", null]],
  ["/transaction", ["seller", null]],
  ["/report", ["seller", null]],
  ["/invitation", ["seller", null]],
  ["/comment", ["seller", null]],
  ["/modify", ["seller", null]],
  ["/admin", ["admin"]],
  ["/owner", ["owner"]],
  ["/setting", ["owner", "seller", "admin"]],
  ["/denied", ["owner", "seller", "admin", null]],
]
);

export function randomInteger(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function isDirtyObject(candidate: any, initial: any) {
  return Object.keys(candidate).every((key) => {
    if (["reception_at", "contract_at"].includes(key)) {
      return toViewFromDate(candidate[key]) != toViewFormat(initial[key]);
    } else {
      return candidate[key] != initial[key];
    }
  });
}