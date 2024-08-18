"use client";

import {Toaster} from "react-hot-toast";
import {NavigatorProvider} from "../context/navigator-context";

export default function({children}: {children: React.ReactNode}) {
  return (
    <NavigatorProvider>
      <Toaster />
      {children}
    </NavigatorProvider>
  );
}