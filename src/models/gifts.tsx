import {ObjectBase} from "@/models/object_base";

class Payment extends ObjectBase {
  constructor(
    public logo: string = "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/payments%2Fmandiri.png?alt=media&token=a5182fad-75c8-4d32-93c1-5ceb5d92388d",
    public name: string = "Mandiri",
  ) {
    super();
  }
}

export class Gift extends ObjectBase {
  constructor(
    public atasNama: string = "Pemilik Rekening",
    public nomor: string = "3635464536",
    public pembayaran: Payment = new Payment().object(),
  ) {
    super();
  }
}

export class Gifts extends ObjectBase {
  constructor(
    public value: Gift[] = [
      new Gift().object(),
    ],
  ) {
    super();
  }
}
