import {HttpsError, onCall} from "firebase-functions/v2/https";
import {Timestamp} from "firebase-admin/firestore";
import {auth as firebaseAuth, firestore as firebaseFirestore} from "firebase-admin";
import {hasSellerClaim} from "../commons/claims_checker";
import {setGlobalOptions} from "firebase-functions/v2/options";
setGlobalOptions({
  maxInstances: 10,
  region: "asia-southeast2",
});


export const createInvitaionOnCall = onCall(async ({data, auth}) => {
  const badRequest = !data.url || !data.theme || !data.customerName || !data.level || !data.resepsionDate;
  if (badRequest) throw new HttpsError("invalid-argument", "Invalid argument.");
  const sellerAuth = await hasSellerClaim(auth);

  try {
    if (!data.customerName) {
      throw new HttpsError("invalid-argument", "Invalid data.");
    } else {
      if (!(/^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/).test(data.customerName)) {
        throw new HttpsError("invalid-argument", "Invalid data.");
      }
    }

    if (!data.url) {
      throw new HttpsError("invalid-argument", "Invalid data.");
    } else {
      if (!(/^[-a-z]+$/).test(data.url)) {
        throw new HttpsError("invalid-argument", "Invalid data.");
      }
    }

    const expiredDate = Timestamp.fromDate(new Date(Date.now() + 3*24*60*60*1000));
    const resepsionDate = Timestamp.fromDate(new Date(data.resepsionDate));

    const sellerData = (await firebaseFirestore().collection("users").doc(sellerAuth.uid).get()).data();
    if (!sellerData) throw new HttpsError("permission-denied", "Seller not found.");

    const sellerManager = await firebaseAuth().getUser(sellerData.sellerManager);

    if (sellerManager.disabled) {
      throw new HttpsError("permission-denied", "Admin disabled.");
    }

    if (!sellerManager.customClaims?.admin) {
      throw new HttpsError("permission-denied", "Admin expired.");
    }

    await firebaseFirestore().runTransaction(async (transaction) => {
      const template = await transaction.get(firebaseFirestore().collection("templates").doc(data.theme));

      if (!template.exists) throw new HttpsError("unknown", "Template not found.");

      transaction.create(firebaseFirestore().collection("invitations").doc(data.url), {
        owner: sellerAuth.uid,
        createdDate: Timestamp.now(),
        expiredDate: expiredDate,
        customerName: data.customerName,
        level: parseInt(data.level),
        resepsionDate: resepsionDate,
        theme: data.theme,
        paid: false,
      });

      transaction.create(firebaseFirestore().collection("invitations").doc(data.url).collection("public").doc("data"), {
        ...template.data(),
        level: parseInt(data.level),
        expiredDate: expiredDate,
        resepsionDate: resepsionDate,
        resepsionDateChanged: false,
        theme: data.theme,
        owner: sellerAuth.uid,
      });
    });

    return {
      message: `Berhasil membuat undangan tema ${data.theme}, url ${data.url}`,
    };
  } catch (err: any) {
    throw new HttpsError("unknown", err.message);
  }
});
