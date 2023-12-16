import {ObjectBase} from "@/models/object-base";
import {Timestamp} from "firebase/firestore";

export class GPSLoc extends ObjectBase {
  constructor(
    public latitude: number = 0,
    public longitude: number = 0,
  ) {
    super();
  }

  toFirestoreObject() {
    return this;
  }
}

export type _Informasi = {
  gpsResepsi: GPSLoc | undefined,
  gpsAkad: GPSLoc | undefined,
  alamatAkad: string | undefined,
  tanggalResepsi: Timestamp,
  tanggalAkad: Timestamp,
  alamatResepsi: string | undefined,
};

export class Informasi extends ObjectBase {
  constructor(
    public gpsResepsi: GPSLoc | undefined = new GPSLoc().object(),
    public gpsAkad: GPSLoc | undefined = new GPSLoc().object(),
    public alamatAkad: string | undefined = "Masjid Raya Bekasi",
    public tanggalResepsi: Date = new Date(Date.now()),
    public tanggalAkad: Date = new Date(Date.now()),
    public alamatResepsi: string | undefined = "Kediaman mempelai wanita",
  ) {
    super();
  }

  toFirestoreObject(): _Informasi {
    return {
      gpsResepsi: this.gpsResepsi,
      gpsAkad: this.gpsAkad,
      alamatAkad: this.alamatAkad,
      tanggalResepsi: Timestamp.fromDate(this.tanggalResepsi),
      tanggalAkad: Timestamp.fromDate(this.tanggalAkad),
      alamatResepsi: this.alamatResepsi,
    };
  }

  static fromFirestore(data: any): Informasi {
    return new Informasi(
      data.gpsResepsi,
      data.gpsAkad,
      data.alamatAkad,
      new Date(data.tanggalResepsi.toMillis()),
      new Date(data.tanggalAkad.toMillis()),
      data.alamatResepsi,
    );
  }
}


