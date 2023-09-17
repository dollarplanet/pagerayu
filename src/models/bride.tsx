import {FormModel} from "@/models/form_model";

export type Bride = {
  ayah: FormModel<string>,
  ibu: FormModel<string>,
  foto: FormModel<string>,
  nama: FormModel<string>,
  panggilan: FormModel<string>,
};
