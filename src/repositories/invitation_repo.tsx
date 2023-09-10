import {collection, query, where, documentId, getCountFromServer, addDoc, Timestamp} from "firebase/firestore";
import {firestore} from "@/helpers/firebase_setting";

/**Cek apakah invitation dengan id tertentu sudah digunakan.*/
export async function isInvitationExist(id: string): Promise<boolean> {
  try {
    const res = await getCountFromServer(
      query(
        collection(firestore, "invitations"),
        where(documentId(), "==", id),
      ),
    );

    if (res.data().count > 0) throw new Error();
    return false;
  } catch {
    return true;
  }
}

/**Menambah greeting untuk invitation berdasarkan id.*/
export async function addGreeting(id: string, data: any): Promise<boolean> {
  try {
    await addDoc(
      collection(firestore, "invitations", id, "greetings"),
      {
        ...data,
        createDate: Timestamp.now(),
      },
    );

    return true;
  } catch {
    return false;
  }
}
