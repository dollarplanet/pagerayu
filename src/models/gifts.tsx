import {ArrayFormCommonData, FormType, ValueCommonData} from "@/models/common_model";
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
    public atasNama: ValueCommonData<string> | undefined = {
      title: "Atas Nama",
      type: "TEXT",
      value: "Pemilik Rekening",
    },
    public nomor: ValueCommonData<string> | undefined = {
      title: "Nomor Rekening",
      type: "TEXT",
      value: "3635464536",
    },
    public pembayaran: ValueCommonData<Payment> | undefined = {
      title: "Nomor Rekening",
      type: "TEXT",
      value: new Payment().object(),
    },
  ) {
    super();
  }
}

export class Gifts extends ObjectBase implements ArrayFormCommonData<Gift> {
  constructor(
    public title: string = "Kado Online",
    public type: FormType = "ARRAY",
    public forms: Gift = new Gift().object(),
    public value: Gift[] = [
      new Gift().object(),
    ],
  ) {
    super();
  }
}
