import {ObjectBase} from "@/models/object_base";

class Payment extends ObjectBase {
  constructor(
    public logo: string = "/payments/mandiri.png",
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
