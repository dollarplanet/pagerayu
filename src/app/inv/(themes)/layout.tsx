"use client";

import {Toaster} from "react-hot-toast";
import {PageIndexProvider} from "../context/page-index-context";
import {CoverContextProvider} from "../context/cover-context";

export default function({children}: {children: React.ReactNode}) {
  return (
      <CoverContextProvider>
        <PageIndexProvider>
          <Toaster />
          {children}
        </PageIndexProvider>
      </CoverContextProvider>
  );
}