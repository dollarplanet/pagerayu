"use client";

import {Toaster} from "react-hot-toast";
import {PageIndexProvider} from "../context/page-index-context";
import {CoverContextProvider} from "../context/cover-context";
import {GalleryContextProvider} from "../context/gallery-context";
import {EditorModalContextProvider} from "../context/editor-modal-context";
import EditorModalProvider from "../components/editor-modal-provider";
import {CoverFormModalContextProvider} from "../context/cover-form-modal-context";
import CoverFormProvider from "../components/cover-form-provider";
import {GalleryFormModalContextProvider} from "../context/gallery-form-modal-context";
import GalleryFormProvider from "../components/gallery-form-provider";
import {BrideFormModalContextProvider} from "../context/bride-form-modal-context";
import BrideFormProvider from "../components/bride-form-provider";

export default function({children}: {children: React.ReactNode}) {
  return (
      <BrideFormModalContextProvider>
        <BrideFormProvider>
          <GalleryFormModalContextProvider>
            <GalleryFormProvider>
              <CoverFormModalContextProvider>
                <CoverFormProvider>
                  <EditorModalContextProvider>
                    <EditorModalProvider>
                      <GalleryContextProvider>
                        <CoverContextProvider>
                          <PageIndexProvider>
                            <Toaster />
                            {children}
                          </PageIndexProvider>
                        </CoverContextProvider>
                      </GalleryContextProvider>
                    </EditorModalProvider>
                  </EditorModalContextProvider>
                </CoverFormProvider>
              </CoverFormModalContextProvider>
            </GalleryFormProvider>
          </GalleryFormModalContextProvider>
        </BrideFormProvider>
      </BrideFormModalContextProvider>
  );
}