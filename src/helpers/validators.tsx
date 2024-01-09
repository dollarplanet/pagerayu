export function notEmpty(value?: string | number) {
  if(typeof value == "string") {
    if(value?.trim().length == 0 || value == undefined) {
      return "Kolom ini tidak boleh kosong";
    }
  } else if(typeof value == "number") {
    if(Number.isNaN(value)) {
      return "Kolom ini tidak boleh kosong";
    }
  }
}

export function sameValue(candidate?: string, message?: string) {
  return function(value?: string) {
    if(value != candidate) {
      return message ?? "Nilai tidak sama";
    }
  };
}

export function validEmail(value?: string) {
  const regex = new RegExp(/^\w+([.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/);
  if(!(value && regex.test(value)) || value == undefined) {
    return "Email tidak valid";
  }
}

export function passwordValidator(value?: string) {
  if(typeof value == "string") {
    if(value?.trim().length == 0 || value == undefined) {
      return "Kolom ini tidak boleh kosong";
    } else if(value.trim().length < 8) {
      return "Minimal 8 karakter";
    }
  } else if(typeof value == "number") {
    if(Number.isNaN(value)) {
      return "Kolom ini tidak boleh kosong";
    }
  }
}

export function templateName(value?: string) {
  const regex = new RegExp(/^[a-z_]+$/);
  if(!(value && regex.test(value)) || value == undefined) {
    return "Template tidak valid";
  }
}

function dataValid(check: any) {
  return typeof check === "object" && !(check instanceof Date) && !(check instanceof Array);
}

export function getDirtyValues(values: any, initialObject: any) {
  const data = {...values};
  const keyValues = Object.keys(data);

  const dirtyValues = keyValues.filter(
    (keyValue) => {
      const childKeys = Object.keys(data[keyValue]);
      const childChecks = childKeys.filter(
        (childKey) => {
          if(dataValid(data[keyValue][childKey])) {
            const thirdKeys = Object.keys(data[keyValue][childKey]);
            const thirdChecks = thirdKeys.filter(
              (thirdKey) => {
                if(data[keyValue][childKey][thirdKey] instanceof Date) {
                  return data[keyValue][childKey][thirdKey].getMilliseconds() != initialObject[keyValue][childKey][thirdKey].getMilliseconds();
                } else {
                  return data[keyValue][childKey][thirdKey] != initialObject[keyValue][childKey][thirdKey];
                }
              },
            );

            thirdKeys.forEach((key) => {
              if(!thirdChecks.includes(key)) delete data[keyValue][childKey][key];
            });

            return thirdChecks.length > 0;
          } else {
            if(data[keyValue][childKey] instanceof Date) {
              return data[keyValue][childKey].getMilliseconds() != initialObject[keyValue][childKey].getMilliseconds();
            } else {
              return data[keyValue][childKey] != initialObject[keyValue][childKey];
            }
          }
        },
      );

      childKeys.forEach((key) => {
        if(!childChecks.includes(key)) delete data[keyValue][key];
      });

      return childChecks.length > 0;
    },
  );

  keyValues.forEach((key) => {
    if(!dirtyValues.includes(key)) delete data[key];
  });

  return data;
}

export function firestoreUpdateData(data: any) {
  const result = new Map();

  Object.keys(data).forEach((first) => {
    const secondKeys = Object.keys(data[first]);

    if(secondKeys.length > 0 && dataValid(data[first])) {
      secondKeys.forEach((second) => {
        const thirdKeys = Object.keys(data[first][second]);

        if(thirdKeys.length > 0 && dataValid(data[first][second])) {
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
  if(file.size > 3 * 1024 * 1024) return false;
  return true;
}

export function validUrl(value?: string) {
  const regex = new RegExp(/^[a-zA-Z0-9.-]*$/);
  if(!(value && regex.test(value)) || value == undefined) {
    return "URL tidak valid";
  }
}

export function validName(value?: string) {
  const regex = new RegExp(/\b([A-ZÀ-ÿ][-,a-z. ']+[ ]*)+/);
  if(!(value && regex.test(value)) || value == undefined) {
    return "Nama tidak valid";
  }
}
