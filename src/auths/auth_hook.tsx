import {useState, useEffect} from "react";
import {auth} from "@/helpers/firebase_setting";
import {UserInfo} from "firebase/auth";

export function useUser() {
  const [user, setUser] = useState(null as UserInfo | null);

  useEffect(function() {
    const unsub = auth.onAuthStateChanged(function(user) {
      setUser(user);
    });

    return () => {
      unsub();
    };
  }, []);

  return user;
}
