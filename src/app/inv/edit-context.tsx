"use client";

import {createContext} from "react";
import {useEdit} from "./use-edit";

export type EditContextType = ReturnType<typeof useEdit> | null;

export const EditContext = createContext<EditContextType>(null);

export function EditProvider({children}: {children: React.ReactNode}) {
  const value = useEdit();

  return (
    <EditContext.Provider value={value}>
      {children}
    </EditContext.Provider>
  );
}