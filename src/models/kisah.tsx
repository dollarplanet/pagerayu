import {ObjectBase} from "@/models/object_base";

export class Kisah extends ObjectBase {
  constructor(
    public judul: string = "2021 - SMA",
    public deskripsi: string | undefined = "Awal pertemuan di sekolah",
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
