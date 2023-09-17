import {FormModel} from "@/models/form_model";

export type StoryData = {
  deskripsi: FormModel<string>,
  foto: FormModel<string>,
  judul: FormModel<string>,
};
