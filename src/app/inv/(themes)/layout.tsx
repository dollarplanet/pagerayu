"use client";

import {Toaster} from "react-hot-toast";
import {PageIndexProvider} from "../context/page-index-context";
import {CoverContextProvider} from "../context/cover-context";
import {GalleryContextProvider} from "../context/gallery-context";
import {ModalContextProvider} from "../context/modal-context";
import ModalProvider from "../context/modal-provider";

export default function({children}: {children: React.ReactNode}) {
  return (
      <ModalContextProvider>
        <ModalProvider>
          <GalleryContextProvider>
            <CoverContextProvider>
              <PageIndexProvider>
                <Toaster />
                {children}
              </PageIndexProvider>
            </CoverContextProvider>
          </GalleryContextProvider>
        </ModalProvider>
      </ModalContextProvider>
  );
}