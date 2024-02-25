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
  ["/in/trash", ["seller"]],
  ["/in/dashboard", ["owner", "seller", "admin", "consumer"]],
  ["/in/catalog", ["owner", "seller", "admin", "consumer"]],
  ["/in/checkout", ["seller", "consumer"]],
  ["/in/transaction", ["seller", "consumer"]],
  ["/in/report", ["seller", "consumer"]],
  ["/in/invitation", ["seller", "consumer"]],
  ["/in/comment", ["seller", "consumer"]],
  ["/in/modify", ["seller", "consumer"]],
  ["/in/admin", ["admin"]],
  ["/in/owner", ["owner"]],
  ["/in/setting", ["owner", "seller", "admin"]],
  ["/in/denied", ["owner", "seller", "admin", "consumer"]],
]
);

export function randomInteger(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function isDirtyObject(candidate: any, initial: any) {
  return Object.keys(candidate).every((key) => {
    if(["reception_at", "contract_at"].includes(key)) {
      return toViewFromDate(candidate[key]) != toViewFormat(initial[key]);
    } else {
      return candidate[key] != initial[key];
    }
  });
}

export const replacer = (key: any, value: any) =>
  typeof value === "bigint" ? value.toString() : value;

export function stringify(data: any) {
  return JSON.stringify(data, replacer);
}

export function money(value: number) {
  let reversed = "";
  let holder = "";
  let final = "";
  let index = 1;
  
  for(const char of value.toString()) {
    reversed = char + reversed;
  }

  for(const char of reversed) {
    holder += (index % 3 === 0) ? (char + ".") : char;
    index += 1;
  }
  
  for(const char of holder) {
    final = char + final;
  }

  
  if (final[0] === ".") {
    return "Rp "+ final.slice(1, final.length);
  }

  return "Rp "+ final;
}