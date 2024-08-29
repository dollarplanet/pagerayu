"use client";

import {useContext} from "react";
import {ModalContext} from "./modal-context";

export default function({children}: any) {
  const {modalOpen, modalBody, closeModal} = useContext(ModalContext)!;

  return (
    <>
      {modalOpen && <div onClick={closeModal} className="fixed top-0 left-0 w-full h-full bg-black/50 z-[1000000] flex items-center justify-center p-4">
        {modalBody}
      </div>}

      {children}
    </>
  );
}