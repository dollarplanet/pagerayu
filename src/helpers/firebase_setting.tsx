import {initializeApp} from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFunctions, httpsCallable} from "firebase/functions";
import {getFirestore} from "firebase/firestore";
import {getStorage} from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const firestore = getFirestore(app);
export const invitationBucket = getStorage(app, "gs://pagerayu-invitation");

const functions = getFunctions(app, "asia-southeast2");
// connectFunctionsEmulator(functions, "127.0.0.1", 5001);
// connectStorageEmulator(invitationBucket, "127.0.0.1", 5002);

export const addAdminRole = httpsCallable<any, any>(functions, "addAdmin");
export const deleteAdminRole = httpsCallable<any, any>(functions, "deleteAdmin");
export const addSellerRole = httpsCallable<any, any>(functions, "addSeller");
export const deleteSellerRole = httpsCallable<any, any>(functions, "deleteSeller");
export const createInvitation = httpsCallable<any, any>(functions, "createInvitation");
export const deletePhotoGallery = httpsCallable<any, any>(functions, "deletePhotoGallery");
export const deleteGreeting = httpsCallable<any, any>(functions, "deleteGreeting");
export const deleteAllGreeting = httpsCallable<any, any>(functions, "deleteAllGreeting");
