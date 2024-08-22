"use client";

import {createContext} from "react";
import usePageIndex from "./use-page-index";

export const PageIndexContext = createContext<ReturnType<typeof usePageIndex> | undefined>(undefined);

export function PageIndexProvider(props: {children: React.ReactNode}) {
  const value = usePageIndex();
  return <PageIndexContext.Provider value={value}>
    {props.children}
  </PageIndexContext.Provider>;
}