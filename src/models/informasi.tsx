import {FormType, FormsCommonData, ValueCommonData} from "@/models/common_model";
import {Timestamp} from "firebase/firestore";
import {ObjectBase} from "@/models/object_base";

class GPSLoc extends ObjectBase {
  constructor(
    public latitude: number = 0,
    public longitude: number = 0,
  ) {
    super();
  }
}

class InformasiForms extends ObjectBase {
  constructor(
    public gpsResepsi: ValueCommonData<GPSLoc> | undefined = {
      value: new GPSLoc().object(),
      type: "LOCATION",
      title: "Lokasi Resepsi",
    },
    public gpsAkad: ValueCommonData<GPSLoc> | undefined = {
      title: "Lokasi Akad",
      value: new GPSLoc().object(),
      type: "LOCATION",
    },
    public alamatAkad: ValueCommonData<string> | undefined = {
      title: "Alamat Akad Nikah",
      value: "Masjid Raya Bekasi",
      type: "TEXTAREA",
    },
    public tanggalResepsi: ValueCommonData<Timestamp> | undefined = {
      title: "Tanggal Resepsi",
      type: "DATETIME",
      value: Timestamp.fromMillis(Date.now()),
    },
    public tanggalAkad: ValueCommonData<Timestamp> | undefined = {
      type: "DATETIME",
      title: "Tanggal Akad Nikah",
      value: Timestamp.fromMillis(Date.now()),
    },
    public alamatResepsi: ValueCommonData<string> | undefined = {
      title: "Alamat Resepsi",
      value: "Kediaman mempelai wanita,",
      type: "TEXTAREA",
    },
  ) {
    super();
  }
}

export class Informasi extends ObjectBase implements FormsCommonData<InformasiForms> {
  constructor(
    public title: string = "Informasi",
    public type: FormType = "GROUP",
    public forms: InformasiForms = new InformasiForms().object(),
  ) {
    super();
  }
}
