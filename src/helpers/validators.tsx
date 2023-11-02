import {toastOptions} from "@/components/toast_options";
import {Timestamp} from "firebase/firestore";
import {toast} from "react-toastify";

function showWarningToast(message?: string) {
  toast.error(message ?? "Harap lengkapi data", toastOptions);
}

export function notEmpty(value?: string) {
  if (value?.length == 0 || value == undefined) {
    showWarningToast();
    return "Kolom ini tidak boleh kosong";
  }
}

export function validEmail(value?: string) {
  if (!value?.match(/^\w+([.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/ || value == undefined)) {
    showWarningToast("Email tidak valid");
    return "Email tidak valid";
  }
}

export function templateName(value?: string) {
  if (!value?.match(/^[a-z_]+$/) || value == undefined) {
    showWarningToast("Template tidak valid");
    return "Template tidak valid";
  }
}

function dataValid(check: any) {
  return typeof check === "object" && !(check instanceof Timestamp) && !(check instanceof Array);
}

export function getDirtyValues(values: any, initialObject: any) {
  const data = {...values};
  const keyValues = Object.keys(data);

  const dirtyValues = keyValues.filter(
    (keyValue) => {
      const childKeys = Object.keys(data[keyValue]);
      const childChecks = childKeys.filter(
        (childKey) => {
          if (dataValid(data[keyValue][childKey])) {
            const thirdKeys = Object.keys(data[keyValue][childKey]);
            const thirdChecks = thirdKeys.filter(
              (thirdKey) => {
                if (data[keyValue][childKey][thirdKey] instanceof Timestamp) {
                  return data[keyValue][childKey][thirdKey].toMillis() != initialObject[keyValue][childKey][thirdKey].toMillis();
                } else {
                  return data[keyValue][childKey][thirdKey] != initialObject[keyValue][childKey][thirdKey];
                }
              },
            );

            thirdKeys.forEach((key) => {
              if (!thirdChecks.includes(key)) delete data[keyValue][childKey][key];
            });

            return thirdChecks.length > 0;
          } else {
            if (data[keyValue][childKey] instanceof Timestamp) {
              return data[keyValue][childKey].toMillis() != initialObject[keyValue][childKey].toMillis();
            } else {
              return data[keyValue][childKey] != initialObject[keyValue][childKey];
            }
          }
        },
      );

      childKeys.forEach((key) => {
        if (!childChecks.includes(key)) delete data[keyValue][key];
      });

      return childChecks.length > 0;
    },
  );

  keyValues.forEach((key) => {
    if (!dirtyValues.includes(key)) delete data[key];
  });

  return data;
}

export function firestoreUpdateData(data: any) {
  const result = new Map();

  Object.keys(data).forEach((first) => {
    const secondKeys = Object.keys(data[first]);

    if (secondKeys.length > 0 && dataValid(data[first])) {
      secondKeys.forEach((second) => {
        const thirdKeys = Object.keys(data[first][second]);

        if (thirdKeys.length > 0 && dataValid(data[first][second])) {
          thirdKeys.forEach((third) => {
            result.set(`${first}.${second}.${third}`, data[first][second][third]);
          });
        } else {
          result.set(`${first}.${second}`, data[first][second]);
        }
      });
    } else {
      result.set(first, data[first]);
    }
  });

  return Object.fromEntries(result);
}

export function mediaSizeValid(file: File) {
  if (file.size > 3 * 1024 * 1024) return false;
  return true;
}
