import {Timestamp} from "firebase/firestore";

export type PrivateData = {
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
