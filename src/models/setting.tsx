import {FormType, FormsCommonData, OptionCommonData} from "@/models/common_model";

class SettingForms {
  constructor(
    public urutan: OptionCommonData<string> = {
      title: "Urutan Mempelai",
      type: "OFFLINEOPTION",
      options: [
        {
          title: "Wanita - Pria",
          value: "WANITAPRIA",
        },
        {
          title: "Pria - Wanita",
          value: "PRIAWANITA",
        },
      ],
    },
  ) { }
}

export class Setting implements FormsCommonData<SettingForms> {
  constructor(
    public title: string = "Pengaturan",
    public type: FormType = "GROUP",
    public forms: SettingForms = new SettingForms(),
  ) { }
}
