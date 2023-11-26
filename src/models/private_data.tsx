import {Timestamp} from "firebase/firestore";

export type PrivateData = {
  seller: string,
  createdDate: Timestamp,
  expiredDate: Timestamp,
  level: number,
  theme: string,
  paid: boolean,
  namaPria: string,
  namaWanita: string,
  themeName: string,
  onTrash: boolean,
  isExpired: boolean,
  expiredChecked: boolean,
};
