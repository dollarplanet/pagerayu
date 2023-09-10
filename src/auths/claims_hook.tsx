import {useState, useEffect} from "react";
import {auth} from "@/helpers/firebase_setting";
import {ParsedToken, getIdTokenResult} from "firebase/auth";

export function useClaims() {
  const [claims, setClaims] = useState(undefined as ParsedToken | undefined);

  useEffect(function() {
    auth.onAuthStateChanged(function(user) {
      if (!user) return;
      getIdTokenResult(user).then(function(value) {
        setClaims(value.claims);
      }).catch(function() {
        setClaims(undefined);
      });
    });
  }, []);

  return claims;
}
