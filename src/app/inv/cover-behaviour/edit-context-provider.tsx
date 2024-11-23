"use client";

import { CoverContextProvider } from "../context/cover-context";
import { EditorModalContextProvider } from "../context/editor-modal-context";
import { EditorModalProvider } from "../components/editor-modal-provider";
import { CoverFormModalContextProvider } from "../context/cover-form-modal-context";
import { CoverFormProvider } from "../components/cover-form-provider";
import { GalleryFormModalContextProvider } from "../context/gallery-form-modal-context";
import { GalleryFormProvider } from "../components/gallery-form-provider";
import { BrideFormModalContextProvider } from "../context/bride-form-modal-context";
import { BrideFormProvider } from "../components/bride-form-provider";
import { StoryFormModalContextProvider } from "../context/story-form-modal-context";
import { VideoFormProvider } from "../components/video-form-provider";
import { VideoModalContextProvider } from "../context/video-modal-context";
import { StoryFormProvider } from "../components/story-form-provider";
import { DateModalContextProvider } from "../context/date-modal-context";
import { DateModalProvider } from "../components/date-modal-provider";
import { GiftFormProvider } from "../components/gift-form-provider";

export function EditContextProvider({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full h-full">
      <div className="relative z-10">
        <DateModalContextProvider>
          <DateModalProvider>
            <VideoModalContextProvider>
              <VideoFormProvider>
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
                                    <CoverContextProvider>
                                      <GiftFormProvider>
                                        {children}
                                      </GiftFormProvider>
                                    </CoverContextProvider>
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
              </VideoFormProvider>
            </VideoModalContextProvider>
          </DateModalProvider>
        </DateModalContextProvider>
      </div>
    </div>
  );
}