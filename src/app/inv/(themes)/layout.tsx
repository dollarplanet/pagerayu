"use client";

import {Toaster} from "react-hot-toast";
import {PageIndexProvider} from "../context/page-index-context";

export default function({children}: {children: React.ReactNode}) {
  return (
    <PageIndexProvider>
      <Toaster />
      {children}
    </PageIndexProvider>
  );
}