import {HttpsError, onCall} from "firebase-functions/v2/https";
import {auth as firebaseAuth, firestore as firebaseFirestore} from "firebase-admin";
import {hasEmail} from "../commons/has_email";
import {hasAdminClaim} from "../commons/claims_checker";
import {setGlobalOptions} from "firebase-functions/v2/options";
setGlobalOptions({
  maxInstances: 10,
  region: "asia-southeast2",
});

export const addSellerOnCall = onCall(async ({data, auth}) => {
  hasEmail(data);
  const adminAuth = await hasAdminClaim(auth);

  try {
    const candidate = await firebaseAuth().getUserByEmail(data.email);
    await firebaseFirestore().collection("users").doc(candidate.uid).set({
      isSeller: true,
      sellerManager: adminAuth.uid,
    }, {merge: true});

    await firebaseAuth().setCustomUserClaims(candidate.uid, {
      ...candidate.customClaims,
      seller: true,
    });

    await firebaseAuth().updateUser(candidate.uid, {
      disabled: false,
    });

    return {
      message: `Berhasil menambah role seller ke ${data.email}`,
    };
  } catch (err: any) {
    throw new HttpsError("unknown", err.message);
  }
});
