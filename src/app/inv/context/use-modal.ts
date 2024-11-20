import {useState} from "react";
import {ShareProps} from "../helpers/muslim-share";
import {Timezone} from "@prisma/client";

type ModalProps = {
  type?: "text" | "textarea";
  field?: string;
  url: string;
  itemId?: number;
  defaultValue?: string;
  defaultTimezone?: Timezone;
  bride?: "man" | "woman";
  shareProps?: ShareProps;
  deleteType?: "gallery" | "story" | "gift" | "bride" | "cover";
}

export function useModal() {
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
