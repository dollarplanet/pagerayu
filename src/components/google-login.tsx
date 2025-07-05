"use client";

import {signIn} from "next-auth/react";
import {GoogleLogo} from "./google-logo";

type Props = {
  title?: string;
}

export function GoogleLogin(props: Props) {
  return (
    <button className="border h-10 border-gray-300 flex gap-2 rounded p-2 font-medium" onClick={() => signIn("google", {callbackUrl: "/invitation", redirect: false})}>
      <GoogleLogo />
      <span>{props.title ?? "Masuk dengan Google"}</span>
    </button>
  );
}