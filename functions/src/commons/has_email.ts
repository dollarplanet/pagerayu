import {HttpsError} from "firebase-functions/v2/https";

export const hasEmail = (data: any) => {
  const badRequest = !data.email;
  if (badRequest) throw new HttpsError("invalid-argument", "Invalid argument.");
};
