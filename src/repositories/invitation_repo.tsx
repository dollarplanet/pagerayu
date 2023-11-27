"use client";

import {useEffect, useState} from "react";
import {useUser} from "@/auths/auth_hook";
import {collection, onSnapshot, query, where, QueryDocumentSnapshot, DocumentData, getDoc, doc, addDoc, Timestamp, getCountFromServer, documentId, orderBy, updateDoc, deleteDoc} from "firebase/firestore";
import {firestore} from "@/helpers/firebase_setting";
import {Greeting} from "@/models/greeting";
import {PublicData} from "@/models/public_data";
import {notFound} from "next/navigation";

/**Mendapatkan data invitation realtime berdasarkan seller.*/
export function useSellerInvitationSnap(): QueryDocumentSnapshot<DocumentData, DocumentData>[] | undefined {
  const [data, setData] = useState(undefined as QueryDocumentSnapshot<DocumentData, DocumentData>[] | undefined);
  const user = useUser();

  useEffect(function() {
    if (!user) return;

    const unsub = onSnapshot(
      query(
        collection(firestore, "invitations"),
        where("seller", "==", user.uid),
        where("status", "<=", 30),
        where("onTrash", "==", false),
        orderBy("status", "asc"),
        orderBy("createdDate", "desc"),
      ), (res) => {
        setData(res.docs);
      },
      (err) => {
        throw err;
      },
    );

    return function() {
      unsub();
    };
  }, [user]);

  return data;
}

/**Mendapatkan data greeting invitation tertentu secara realtime.*/
export function useGreetingSnap(id: string): Greeting[] {
  const [data, setData] = useState([] as Greeting[]);

  useEffect(function() {
    const unsub = onSnapshot(
      collection(firestore, "invitations", id, "greetings"),
      (snap) => {
        const temp: DocumentData[] = [];
        snap.forEach(function(snapData) {
          return temp.push({
            id: snapData.id,
            ...snapData.data(),
          });
        });
        setData(temp.sort(function(a, b) {
          return b.createDate?.toMillis() - a.createDate?.toMillis();
        }) as any);
      },
      (err) => {
        throw err;
      },
    );

    return function() {
      unsub();
    };
  }, []);

  return data;
}

/**Mendapatkan data public invitation.*/
export function usePublicInvitationDocument(id: string): PublicData | undefined {
  const [data, setData] = useState(undefined as PublicData | undefined);

  async function getData() {
    const snap = await getDoc(doc(firestore, "invitations", id, "public", "data"));
    if (!snap.exists()) {
      notFound();
    }
    setData(snap.data() as PublicData);
  }

  useEffect(function() {
    getData();
  }, []);

  return data;
}

/**Mendapatkan data public invitation realtime berdasarkan.*/
export function usePublicInvitationSnap(id: string): PublicData | undefined {
  const [data, setData] = useState(undefined as PublicData | undefined);

  useEffect(function() {
    const unsub = onSnapshot(
      doc(firestore, "invitations", id, "public", "data"),
      (res) => {
        setData(res.data() as PublicData);
        return;
      },
      (err) => {
        throw err;
      },
    );

    return function() {
      unsub();
    };
  }, []);

  return data;
}

/**Cek apakah invitation dengan id tertentu sudah digunakan.*/
export async function isInvitationExist(id: string): Promise<boolean> {
  try {
    const res = await getCountFromServer(
      query(
        collection(firestore, "invitations"),
        where(documentId(), "==", id),
      ),
    );

    console.log(res.data().count);

    if (res.data().count > 0) throw new Error();
    return false;
  } catch (err: any) {
    if (err?.code == "permission-denied") return false;
    return true;
  }
}

export type AddGreetingProps = {
  id: string,
  data: Greeting,
  seller: string,
};

/**Menambah greeting untuk invitation berdasarkan id.*/
export async function addGreeting({id, data, seller}: AddGreetingProps) {
  await addDoc(
    collection(firestore, "invitations", id, "greetings"),
    {
      ...data,
      seller: seller,
      createDate: Timestamp.now(),
    },
  );
}

/**Hapus greetings */
export async function deleteGreeting(props: {url: string, id: string}) {
  const docRef = doc(firestore, "invitations", props.url, "greetings", props.id);
  await deleteDoc(docRef);
}

/**Update public data berdasarkan ID.*/
export async function updatePublicInvitationData(id: string, data: any) {
  const dataRef = doc(firestore, "invitations", id, "public", "data");
  await updateDoc(dataRef, data);
}

/**Mendapatkan data invitation realtime berdasarkan seller.*/
export function useTrashInvitationSnap(): QueryDocumentSnapshot<DocumentData, DocumentData>[] | undefined {
  const [data, setData] = useState(undefined as QueryDocumentSnapshot<DocumentData, DocumentData>[] | undefined);
  const user = useUser();

  useEffect(function() {
    if (!user) return;

    const unsub = onSnapshot(
      query(
        collection(firestore, "invitations"),
        where("seller", "==", user.uid),
        where("status", "<=", 30),
        where("onTrash", "==", true),
        orderBy("status", "asc"),
        orderBy("trashDate", "desc"),
      ), (res) => {
        setData(res.docs);
      },
      (err) => {
        throw err;
      },
    );

    return function() {
      unsub();
    };
  }, [user]);

  return data;
}
