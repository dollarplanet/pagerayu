import {AuthData} from "firebase-functions/lib/common/providers/https";
import {HttpsError} from "firebase-functions/v2/https";
import {auth as firebaseAuth} from "firebase-admin";

export const hasOwnerClaim = async (auth: AuthData | undefined) => {
  if (!auth) throw new HttpsError("permission-denied", "Access denied.");
  const ownerAuth = await firebaseAuth().getUser(auth.uid);
  if (!ownerAuth.customClaims?.owner) throw new HttpsError("permission-denied", "Access denied.");
  return ownerAuth;
};

export const hasAdminClaim = async (auth: AuthData | undefined) => {
  if (!auth) throw new HttpsError("permission-denied", "Access denied.");
  const adminAuth = await firebaseAuth().getUser(auth.uid);
  if (!adminAuth.customClaims?.admin) throw new HttpsError("permission-denied", "Access denied.");
  return adminAuth;
};

export const hasSellerClaim = async (auth: AuthData | undefined) => {
  if (!auth) throw new HttpsError("permission-denied", "Access denied.");
  const sellerAuth = await firebaseAuth().getUser(auth.uid);
  if (!sellerAuth.customClaims?.seller) throw new HttpsError("permission-denied", "Access denied.");
  return sellerAuth;
};
