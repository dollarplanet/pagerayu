import {Timestamp} from "firebase/firestore";

export type Greeting = {
  createDate?: Timestamp,
  writer: string,
  description: string,
  attend?: boolean,
  id: string,
  seller: string,
};
