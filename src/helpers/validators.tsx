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

export const allowedContentTypes = ['image/jpeg', 'image/png', 'image/avif', 'image/webp', 'image/bmp'];