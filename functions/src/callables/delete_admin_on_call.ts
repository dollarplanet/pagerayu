import {HttpsError, onCall} from "firebase-functions/v2/https";
import {auth as firebaseAuth, firestore as firebaseFirestore} from "firebase-admin";
import {hasOwnerClaim} from "../commons/claims_checker";
import {hasEmail} from "../commons/has_email";
import {setGlobalOptions} from "firebase-functions/v2/options";
setGlobalOptions({
  maxInstances: 10,
  region: "asia-southeast2",
});

export const deleteAdminOnCall = onCall(async ({data, auth}) => {
  hasEmail(data);
  await hasOwnerClaim(auth);

  try {
    const candidate = await firebaseAuth().getUserByEmail(data.email);
    await firebaseFirestore().collection("users").doc(candidate.uid).set({
      isAdmin: false,
    }, {merge: true});

    await firebaseAuth().setCustomUserClaims(candidate.uid, {
      ...candidate.customClaims,
      admin: false,
    });

    await firebaseAuth().updateUser(candidate.uid, {
      disabled: true,
    });

    return {
      message: `Berhasil menghapus role admin dari ${data.email}`,
    };
  } catch (err: any) {
    throw new HttpsError("unknown", err.message);
  }
});
