import {createContext, useState} from "react";

function useModal() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalBody, setModalBody] = useState<React.ReactNode>(null);

  const openModal = (children: React.ReactNode) => {
    setModalBody(children);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalBody(null);
  };

  return {
    modalOpen,
    modalBody,
    openModal,
    closeModal
  };
}

export const ModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function ModalContextProvider({children}: any) {
  const value = useModal();

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}