import {Timestamp} from "firebase/firestore";
import {ObjectBase} from "@/models/object_base";

export class GPSLoc extends ObjectBase {
  constructor(
    public latitude: number = 0,
    public longitude: number = 0,
  ) {
    super();
  }
}

export class Informasi extends ObjectBase {
  constructor(
    public gpsResepsi: GPSLoc | undefined = new GPSLoc().object(),
    public gpsAkad: GPSLoc | undefined = new GPSLoc().object(),
    public alamatAkad: string | undefined = "Masjid Raya Bekasi",
    public tanggalResepsi: Timestamp = Timestamp.fromMillis(Date.now()),
    public tanggalAkad: Timestamp = Timestamp.fromMillis(Date.now()),
    public alamatResepsi: string | undefined = "Kediaman mempelai wanita",
  ) {
    super();
  }
}
