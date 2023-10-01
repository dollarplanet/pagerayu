import {FormType, FormsCommonData, OptionCommonData} from "@/models/common_model";
import {ObjectBase} from "@/models/object_base";

class SettingForms extends ObjectBase {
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
  ) {
    super();
  }
}

export class Setting extends ObjectBase implements FormsCommonData<SettingForms> {
  constructor(
    public title: string = "Pengaturan",
    public type: FormType = "GROUP",
    public forms: SettingForms = new SettingForms().object(),
  ) {
    super();
  }
}
