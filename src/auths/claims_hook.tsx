import {useState, useEffect} from "react";
import {auth} from "@/helpers/firebase_setting";
import {ParsedToken, getIdTokenResult} from "firebase/auth";

export function useClaims(): ParsedToken | undefined {
  const [claims, setClaims] = useState(undefined as ParsedToken | undefined);

  useEffect(function() {
    const unsub = auth.onAuthStateChanged(
      (user) => {
        if (!user) throw new Error();

        getIdTokenResult(user).then((value) => {
          setClaims(value.claims);
        }).catch(() => {
          throw new Error("Gagal mendapatkan data user claims.");
        });
      },
      (err) => {
        throw err;
      },
    );

    return () => {
      unsub();
    };
  }, []);

  return claims;
}
