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
