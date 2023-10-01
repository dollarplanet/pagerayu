import {DocumentData, doc, getDoc, setDoc} from "firebase/firestore";
import {firestore} from "@/helpers/firebase_setting";
import {ErrorData, SuccessData} from "@/models/common_model";

/**Membuat template.*/
export async function setTemplate(name: string, template: any): Promise<boolean> {
  try {
    await setDoc(doc(firestore, "templates", name), template);
    return true;
  } catch (e) {
    console.log(e);
    return false;
  }
}

/**Mendapatkan online option berdasarkan id.*/
export async function getOptions(id: string): Promise<SuccessData<DocumentData> | ErrorData<string>> {
  try {
    const result = await getDoc(doc(firestore, "optionWarehouse", id));
    if (!result.exists()) throw new Error();
    return new SuccessData(result.data());
  } catch {
    return new ErrorData("Gagal mendapatkan opsi.");
  }
}
