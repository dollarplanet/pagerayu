import {doc, getDoc, setDoc} from "firebase/firestore";
import {firestore} from "@/helpers/firebase_setting";
import {ErrorData, Option, SuccessData} from "@/models/common_model";

/**Membuat template.*/
export async function setTemplate(name: string, template: any): Promise<boolean> {
  try {
    await setDoc(doc(firestore, "templates", name), template);
    return true;
  } catch (e) {
    return false;
  }
}

/**Mendapatkan online option berdasarkan id.*/
export async function getOptions<T>(id: string): Promise<SuccessData<Option<T>[]> | ErrorData<string>> {
  try {
    const result = await getDoc(doc(firestore, "optionWarehouse", id));
    if (!result.exists()) throw new Error();
    const raw = result.data();
    const data = Object.keys(raw).map((key) => raw[key] as Option<T>);
    return new SuccessData(data);
  } catch {
    return new ErrorData("Gagal mendapatkan opsi.");
  }
}
