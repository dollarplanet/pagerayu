import {FormType, FormsCommonData, ValueCommonData} from "@/models/common_model";
import {Timestamp} from "firebase/firestore";

class GPSLoc {
  constructor(
    public latitude: number = 0,
    public longitude: number = 0,
  ) { }
}

class InformasiForms {
  constructor(
      public gpsResepsi: ValueCommonData<GPSLoc> | undefined = {
        value: new GPSLoc(),
          type: "LOCATION",
          title: "Lokasi Resepsi",
      },
      public gpsAkad: ValueCommonData<GPSLoc> | undefined = {
          title: "Lokasi Akad",
          value: new GPSLoc(),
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
  ) {}
}

export class Informasi implements FormsCommonData<InformasiForms> {
  constructor(
    public title: string = "Informasi",
    public type: FormType = "GROUP",
    public forms: InformasiForms = new InformasiForms(),
  ) {}
}
