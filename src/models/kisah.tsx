import {ArrayFormCommonData, FormType, ValueCommonData} from "@/models/common_model";
import {ObjectBase} from "@/models/object_base";

class KisahForms extends ObjectBase {
  constructor(
    public foto: ValueCommonData<string> | undefined = {
      type: "SINGLEIMAGE",
      title: "Gambar",
      value: "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fbride-1255520_1280.jpg?alt=media&token=387d7b70-f806-4b8c-b79f-f2d6ad5b5d9c",
    },
    public deskripsi: ValueCommonData<string> | undefined = {
      type: "TEXTAREA",
      title: "Deskripsi",
      value: "Awal pertemuan di sekolah",
    },
    public judul: ValueCommonData<string> | undefined = {
      title: "Judul",
      type: "TEXT",
      value: "2021 - SMA",
    },
  ) {
    super();
  }
}

export class Kisah extends ObjectBase implements ArrayFormCommonData<KisahForms> {
  constructor(
    public title: string = "Informasi",
    public type: FormType = "ARRAY",
    public forms: KisahForms = new KisahForms().object(),
    public value: KisahForms[] = [
      new KisahForms().object(),
      new KisahForms().object(),
      new KisahForms().object(),
    ],
  ) {
    super();
  }
}
