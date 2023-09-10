"use client";

import {useEffect, useState} from "react";
import {useUser} from "@/auths/auth_hook";
import {collection, onSnapshot, query, where, QueryDocumentSnapshot, DocumentData, getDoc, doc} from "firebase/firestore";
import {firestore} from "@/helpers/firebase_setting";
import {ErrorData} from "@/models/common_model";

/**Mendapatkan data invitation realtime berdasarkan seller.*/
export function useSellerInvitationSnap(): QueryDocumentSnapshot<DocumentData, DocumentData>[] | undefined {
  const [data, setData] = useState(undefined as QueryDocumentSnapshot<DocumentData, DocumentData>[] | undefined);
  const user = useUser();

  useEffect(function() {
    if (!user) return;
    const unsub = onSnapshot(
      query(
        collection(firestore, "invitations"),
        where("owner", "==", user.uid)), function(res) {
          setData(res.docs);
          return;
        });

    return function() {
      unsub();
    };
  }, [user]);

  return data;
}

/**Mendapatkan data greeting invitation tertentu secara realtime.*/
export function useGreetingSnap(id: string): DocumentData[] {
  const [data, setData] = useState([] as DocumentData[]);

  useEffect(function() {
    const unsub = onSnapshot(
      collection(firestore, "invitations", id, "greetings"),
      function(snap) {
        const temp: DocumentData[] = [];
        snap.forEach(function(snapData) {
          return temp.push(snapData.data());
        });
        setData(temp.sort(function(a, b) {
          return b.createDate?.toMillis() - a.createDate?.toMillis();
        }));
      },
    );

    return function() {
      unsub();
    };
  }, []);

  return data;
}

/**Mendapatkan data public invitation.*/
export function usePublicInvitationDocument(id: string): any | ErrorData<any> {
  const [data, setData] = useState(undefined as any | ErrorData<any>);

  async function getData() {
    try {
      const snap = await getDoc(doc(firestore, "invitations", id, "public/data"));
      if (!snap.exists()) {
        setData(new ErrorData(""));
        return;
      }
      setData(snap.data());
    } catch {
      setData(new ErrorData(""));
    }
  }

  useEffect(function() {
    getData();
  }, []);

  return data;
}
