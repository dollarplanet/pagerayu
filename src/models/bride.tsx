import {FormType, FormsCommonData, ValueCommonData} from "@/models/common_model";
import {ObjectBase} from "@/models/object_base";

class BrideData extends ObjectBase {
  constructor(
    public ibu: ValueCommonData<string> | undefined = {
      "title": "Nama Ibu",
      "value": "Nama Ibu",
      "type": "TEXT",
    },
    public panggilan: ValueCommonData<string> | undefined = {
      "title": "Nama Panggilan",
      "value": "Jane",
      "type": "TEXT",
    },
    public ayah: ValueCommonData<string> | undefined = {
      "value": "Nama Ayah",
      "title": "Nama Ayah",
      "type": "TEXT",
    },
    public foto: ValueCommonData<string> | undefined = {
      "title": "Foto",
      "value": "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Ffoto_pria.jpg?alt=media&token=13412c7f-de6e-45d4-89a9-6b46aa3ece59",
      "type": "SINGLEIMAGE",
    },
  ) {
    super();
  }
}

export class Bride extends ObjectBase implements FormsCommonData<BrideData> {
  constructor(
    public forms: BrideData = new BrideData().object(),
    public title: string = "Mempelai",
    public type: FormType = "GROUP",
  ) {
    super();
  }
}
