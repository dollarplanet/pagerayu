"use client";

import {Toaster} from "react-hot-toast";
import {PageIndexProvider} from "../context/page-index-context";
import {useEffect} from "react";

export default function({children}: {children: React.ReactNode}) {
  useEffect(() => {
    document.documentElement.requestFullscreen().catch(() => {
      // do nothing
    });
  }, []);

  return (
      <PageIndexProvider>
        <Toaster />
        {children}
      </PageIndexProvider>
  );
}