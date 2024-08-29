import {createContext, useState} from "react";

type ModalProps = {
  type: "text" | "textarea",
  field: string,
  url: string,
  defaultValue?: string,
}

function useModal() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProps, setModalProps] = useState<ModalProps | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  const openModal = (props: ModalProps) => {
    setModalProps(props);
    setModalOpen(true);
  };

  const closeModal = () => {
    if(loading) return;
    setModalOpen(false);
    setModalProps(undefined);
  };

  return {
    modalOpen,
    modalProps,
    openModal,
    closeModal,
    loading,
    setLoading,
  };
}

export const EditorModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function EditorModalContextProvider({children}: any) {
  const value = useModal();

  return <EditorModalContext.Provider value={value}>{children}</EditorModalContext.Provider>;
}