import {Timestamp} from "firebase/firestore";

type _PrivateData = {
  id: any,
  seller: string,
  createdDate: Timestamp,
  expiredDate: Timestamp,
  level: number,
  theme: string,
  namaPria: string,
  namaWanita: string,
  themeName: string,
  onTrash: boolean,
  status: number,
  expiredChecked: boolean,
  trashDate: Timestamp,
};

export class PrivateData {
  constructor(
    public id: any,
    public seller: string,
    public createdDate: Date,
    public expiredDate: Date,
    public level: number,
    public theme: string,
    public namaPria: string,
    public namaWanita: string,
    public themeName: string,
    public onTrash: boolean,
    public status: number,
    public expiredChecked: boolean,
    public trashDate: Date,
  ) { }

  toFirestoreObject(): _PrivateData {
    return {
      id: this.id,
      seller: this.seller,
      createdDate: Timestamp.fromDate(this.createdDate),
      expiredDate: Timestamp.fromDate(this.expiredDate),
      level: this.level,
      theme: this.theme,
      namaPria: this.namaPria,
      namaWanita: this.namaWanita,
      themeName: this.themeName,
      onTrash: this.onTrash,
      status: this.status,
      expiredChecked: this.expiredChecked,
      trashDate: Timestamp.fromDate(this.trashDate),
    };
  }

  static fromFirestore(data: any, id: any): PrivateData {
    return new PrivateData(
      id,
      data.seller,
      new Date(data.createdDate.toMillis()),
      new Date(data.expiredDate.toMillis()),
      data.level,
      data.theme,
      data.namaPria,
      data.namaWanita,
      data.themeName,
      data.onTrash,
      data.status,
      data.expiredChecked,
      data.trashDate,
    );
  }
}
