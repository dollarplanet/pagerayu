import {toViewFormat, toViewFromDate} from "@/helpers/date-formatter";
import {STATUS} from "@/helpers/status";
import {Options as CompressOption} from "browser-image-compression";

export type ArrayElement<ArrayType extends readonly unknown[] | null> =
  ArrayType extends readonly (infer ElementType)[] ? ElementType : never;

export function uniqueNameMaker() {
  return Date.now().toString() + Math.floor(Math.random() * 100).toString();
}



/**
 * Translate error message from server
 * @param {Error} err error object from server
 * @return {string} translated error message
 */
export function errorTranslate(err: any): string {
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

/**
 * List of access library
 */
export const accessLibrary = new Map([
  ["/trash", ["seller", "consumer"]],
  ["/dashboard", ["owner", "seller", "admin", "consumer"]],
  ["/katalog", ["owner", "seller", "admin", "consumer"]],
  ["/checkout", ["seller", "consumer"]],
  ["/transaction", ["seller", "consumer"]],
  ["/report", ["seller", "consumer"]],
  ["/invitation", ["seller", "consumer"]],
  ["/comment", ["seller", "consumer"]],
  ["/edit", ["seller", "consumer"]],
  ["/admin", ["admin"]],
  ["/owner", ["owner"]],
  ["/setting", ["owner", "seller", "admin"]],
  ["/denied", ["owner", "seller", "admin", "consumer"]],
]
);

/**
 * Generate a random integer between min (included) and max (included)
 * @param {number} min The minimum value
 * @param {number} max The maximum value
 * @returns {number} The random integer
 */
export function randomInteger(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Check if an object is dirty compared to its initial value
 * @param {Object} candidate The modified object
 * @param {Object} initial The initial object
 * @returns {boolean} Whether the object is dirty
 */
export function isDirtyObject(candidate: any, initial: any): boolean {
  return Object.keys(candidate).every((key) => {
    if(["receptionAt", "contractAt"].includes(key)) {
      return toViewFromDate(candidate[key]) != toViewFormat(initial[key]);
    } else {
      return candidate[key] != initial[key];
    }
  });
}


/**
 * Formats a number into a money string
 * @param {number} value The value to format
 * @returns {string} The formatted money
 */
export function money(value: number): string {
  if (value === 0) return "GRATIS";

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


  if(final[0] === ".") {
    return "Rp " + final.slice(1, final.length);
  }

  return "Rp " + final;
}

export function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function invitationCardDecoration(status: number) {
  let badgeBg = "bg-white";
  switch(status) {
    case STATUS.WAITPAYMENT:
      badgeBg = "bg-orange-100";
      break;
    case STATUS.UNPAID:
      badgeBg = "bg-red-100";
      break;
    case STATUS.UNPAIDEXPIRED:
      badgeBg = "bg-red-100";
      break;
    case STATUS.PAID:
      badgeBg = "bg-green-100";
      break;
  }

  let decorationBg = "bg-white";
  switch(status) {
    case STATUS.WAITPAYMENT:
      decorationBg = "bg-orange-400";
      break;
    case STATUS.UNPAID:
      decorationBg = "bg-red-400";
      break;
    case STATUS.UNPAIDEXPIRED:
      decorationBg = "bg-red-400";
      break;
    case STATUS.PAID:
      decorationBg = "bg-green-400";
      break;
  }

  return {
    badgeBg,
    decorationBg
  };
}

export function compressOption(onProgress: (p: number) => void): CompressOption {
  return {
    maxSizeMB: 0.5,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    onProgress: onProgress,
  };
}

export const maxPhotoSize = 500 * 1024;