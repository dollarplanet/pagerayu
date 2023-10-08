import {ObjectBase} from "@/models/object_base";

export class Kisah extends ObjectBase {
  constructor(
    public foto: string | undefined = "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fbride-1255520_1280.jpg?alt=media&token=387d7b70-f806-4b8c-b79f-f2d6ad5b5d9c",
    public deskripsi: string | undefined = "Awal pertemuan di sekolah",
    public judul: string = "2021 - SMA",
  ) {
    super();
  }
}

export class KisahList extends ObjectBase {
  constructor(
    public value: Kisah[] = [
      new Kisah().object(),
      new Kisah().object(),
      new Kisah().object(),
    ],
  ) {
    super();
  }
}
