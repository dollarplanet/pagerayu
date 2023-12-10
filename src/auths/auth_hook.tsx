import {useState, useEffect} from "react";
import {auth} from "@/helpers/firebase_setting";
import {UserInfo} from "firebase/auth";

export function useUsex(): UserInfo | undefined {
  const [user, setUser] = useState(undefined as UserInfo | undefined);

  useEffect(function() {
    const unsub = auth.onAuthStateChanged(
      (us) => {
        if (!us) throw new Error("Gagal mendapatkan info user.");

        setUser(us);
      },
      (err) => {
        throw err;
      },
    );

    return () => {
      unsub();
    };
  }, []);

  return user;
}
