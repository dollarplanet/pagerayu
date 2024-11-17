import {createContext, useState} from "react";

function useModal() {  
  const [open, setOpen] = useState(false);

  const fullscreenConfirm = () => {
    setOpen(true);
  };

  const fullscreenConfirmClose = () => {
    setOpen(false);
  };

  return {
    open,
    setOpen,
    fullscreenConfirm,
    fullscreenConfirmClose,
  };
}

export const FullscreenModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function FullscreenModalContextProvider({children}: any) {
  const value = useModal();

  return <FullscreenModalContext.Provider value={value}>{children}</FullscreenModalContext.Provider>;
}