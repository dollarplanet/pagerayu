import {HttpsError, onCall} from "firebase-functions/v2/https";
import {auth as firebaseAuth, firestore as firebaseFirestore} from "firebase-admin";
import {hasEmail} from "../commons/has_email";
import {hasAdminClaim} from "../commons/claims_checker";
import {setGlobalOptions} from "firebase-functions/v2/options";
setGlobalOptions({
  maxInstances: 10,
  region: "asia-southeast2",
});

export const deleteSellerOnCall = onCall(async ({data, auth}) => {
  hasEmail(data);
  const adminAuth = await hasAdminClaim(auth);

  try {
    const candidate = await firebaseAuth().getUserByEmail(data.email);
    await firebaseFirestore().collection("users").doc(candidate.uid).set({
      isSeller: false,
      sellerManager: adminAuth.uid,
    }, {merge: true});

    await firebaseAuth().setCustomUserClaims(candidate.uid, {
      ...candidate.customClaims,
      seller: false,
    });

    await firebaseAuth().updateUser(candidate.uid, {
      disabled: true,
    });

    return {
      message: `Berhasil menghapus role seller dari ${data.email}`,
    };
  } catch (err: any) {
    throw new HttpsError("unknown", err.message);
  }
});
