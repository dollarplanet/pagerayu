import {Timestamp} from "firebase/firestore";

type _Greeting = {
  createDate?: Timestamp,
  writer: string,
  description: string,
  attend?: boolean,
  id?: string,
  seller: string,
};

export class Greeting {
  constructor(
    public writer: string,
    public description: string,
    public seller: string,
    public id?: string,
    public createDate?: Date,
    public attend?: boolean,
  ) { }

  toFirestoreObject(): _Greeting {
    return {
      createDate: Timestamp.fromDate(this.createDate ?? new Date()),
      writer: this.writer,
      description: this.description,
      seller: this.seller,
    };
  }

  static fromFirestore(data: any): Greeting {
    return new Greeting(
      data.writer,
      data.description,
      data.seller,
      data.id,
      new Date(data.createDate.toMillis()),
      data.attend,
    );
  }
}
