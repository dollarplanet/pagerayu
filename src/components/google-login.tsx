"use client";

import {signIn} from "next-auth/react";
import {GoogleLogo} from "./google-logo";

export function GoogleLogin() {
  return (
    <button className="border h-10 border-gray-300 flex gap-2 rounded p-2 font-medium" onClick={() => signIn("google", {callbackUrl: "/invitation", redirect: false})}>
      <GoogleLogo />
      <span>Masuk dengan Google</span>
    </button>
  );
}