'use client';

import {GoogleLogo} from "@/components/google-logo";
import {signIn} from "next-auth/react";

export default function() {
  return (
    <div className="animate__animated animate__backInRight animate__slow animate__repeat-1 fixed right-4 top-4 rounded shadow-md shadow-black/10 bg-white p-4 flex items-center justify-center z-50">
      <button className="border border-gray-300 flex gap-2 rounded p-2 font-medium" onClick={() => signIn("google", {callbackUrl: "/in/invitation", redirect: false})}>
        <GoogleLogo />
        <span>Masuk dengan Google</span>
      </button>
    </div>
  );
}