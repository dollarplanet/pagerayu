export function notEmpty(value?: string) {
  if (value?.length == 0 || value == undefined) return "Kolom ini tidak boleh kosong";
}

export function validEmail(value?: string) {
  if (!value?.match(/^\w+([.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/ || value == undefined)) {
    return "Email tidak valid";
  }
}

export function templateName(value?: string) {
  if (!value?.match(/^[a-z_]+$/) || value == undefined) {
    return "Template tidak valid";
  }
}

export function getDirtyValues(values: any, initialObject: any) {
  const data = {...values};
  const keyValues = Object.keys(data);

  const dirtyValues = keyValues.filter(
    (keyValue) => {
      const childKeys = Object.keys(data[keyValue]);
      const childChecks = childKeys.filter(
        (childKey) => {
          if (typeof data[keyValue][childKey] === "object") {
            const thirdKeys = Object.keys(data[keyValue][childKey]);
            const thirdChecks = thirdKeys.filter(
              (thirdKey) => data[keyValue][childKey][thirdKey] != initialObject[keyValue][childKey][thirdKey],
            );

            thirdKeys.forEach((key) => {
              if (!thirdChecks.includes(key)) delete data[keyValue][childKey][key];
            });

            return thirdChecks.length > 0;
          } else {
            return data[keyValue][childKey] != initialObject[keyValue][childKey];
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

  function dataValid(check: any) {
    // let valid = true;
    // switch (typeof check) {
    //   case "string":
    //     valid = false;
    //     break;
    //   case "number":
    //     valid = false;
    //     break;
    //   case "boolean":
    //     valid = false;
    //     break;
    //   case "bigint":
    //     valid = false;
    //     break;
    //   case "function":
    //     valid = false;
    //     break;
    // }
    return typeof check === "object";
  }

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
