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
import StoryFormProvider from "../components/story-form-provider";
import {StoryFormModalContextProvider} from "../context/story-form-modal-context";
import GiftFormProvider from "../components/gift-form-provider";
import {GiftFormModalContextProvider} from "../context/gift-form-modal-context";
import GreetingFormProvider from "../components/greeting-form-provider";
import {GreetingModalContextProvider} from "../context/greeting-modal-context";
import {VideoModalContextProvider} from "../context/video-modal-context";
import VideoFormProvider from "../components/video-form-provider";

export default function({children}: {children: React.ReactNode}) {
  return (
      <VideoModalContextProvider>
        <VideoFormProvider>
          <GreetingModalContextProvider>
            <GreetingFormProvider>
              <GiftFormModalContextProvider>
                <GiftFormProvider>
                  <StoryFormModalContextProvider>
                    <StoryFormProvider>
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
                    </StoryFormProvider>
                  </StoryFormModalContextProvider>
                </GiftFormProvider>
              </GiftFormModalContextProvider>
            </GreetingFormProvider>
          </GreetingModalContextProvider>
        </VideoFormProvider>
      </VideoModalContextProvider>
  );
}