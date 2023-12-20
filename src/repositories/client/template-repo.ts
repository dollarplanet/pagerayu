import { doc, getDoc, setDoc } from "firebase/firestore";
import { firestore } from "@/helpers/firebase-setting";
import { Option } from "@/models/common-model";

/**Membuat template.*/
export async function setTemplate(name: string, template: any) {
  await setDoc(doc(firestore, "templates", name), template);
}

/**Mendapatkan online option berdasarkan id.*/
export async function getOptions<T>(id: string) {
  const result = await getDoc(doc(firestore, "optionWarehouse", id));
  if (!result.exists()) throw new Error();
  const raw = result.data();
  const data = Object.keys(raw).map((key) => raw[key] as Option<T>);
  return data;
}
