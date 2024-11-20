"use client";

import { Toaster } from "react-hot-toast";
import { PageIndexProvider } from "../context/page-index-context";
import { CoverContextProvider } from "../context/cover-context";
import { GalleryContextProvider } from "../context/gallery-context";
import { EditorModalContextProvider } from "../context/editor-modal-context";
import { EditorModalProvider } from "../components/editor-modal-provider";
import { CoverFormModalContextProvider } from "../context/cover-form-modal-context";
import { CoverFormProvider } from "../components/cover-form-provider";
import { GalleryFormModalContextProvider } from "../context/gallery-form-modal-context";
import { GalleryFormProvider } from "../components/gallery-form-provider";
import { BrideFormModalContextProvider } from "../context/bride-form-modal-context";
import { BrideFormProvider } from "../components/bride-form-provider";
import { StoryFormModalContextProvider } from "../context/story-form-modal-context";
import { GiftFormModalContextProvider } from "../context/gift-form-modal-context";
import { GreetingModalContextProvider } from "../context/greeting-modal-context";
import { VideoFormProvider } from "../components/video-form-provider";
import { MusicModalContextProvider } from "../context/music-form-modal-context";
import { VideoModalContextProvider } from "../context/video-modal-context";
import { GreetingFormProvider } from "../components/greeting-form-provider";
import { MusicFormProvider } from "../components/music-form-provider";
import { GiftFormProvider } from "../components/gift-form-provider";
import { StoryFormProvider } from "../components/story-form-provider";
import { DateModalContextProvider } from "../context/date-modal-context";
import { DateModalProvider } from "../components/date-modal-provider";
import { ShareModalContextProvider } from "../context/share-modal-context";
import { ShareFormProvider } from "../components/share-form-provider";
import { StoryContextProvider } from "../context/story-context";
import { FullscreenModalContextProvider } from "../context/fullscreen-modal-context";
import { FullscreenModalProvider } from "../components/fullscreen-modal-provider";
import { DeleteGreetingModalContextProvider } from "../context/delete-greeting-modal-context";
import { DeleteGreetingModalProvider } from "../components/delete-greeting-modal-provider";
import { DeleteGalleryModalContextProvider } from "../context/delete-gallery-modal-context";
import { DeleteGalleryModalProvider } from "../components/delete-gallery-modal-provider";

export function LayoutTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full h-full">
      <div className="relative z-10">
        <StoryContextProvider>
          <ShareModalContextProvider>
            <ShareFormProvider>
              <DateModalContextProvider>
                <DateModalProvider>
                  <MusicModalContextProvider>
                    <MusicFormProvider>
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
                                                          <DeleteGreetingModalContextProvider>
                                                            <DeleteGreetingModalProvider>
                                                              <DeleteGalleryModalContextProvider>
                                                                <DeleteGalleryModalProvider>
                                                                  <FullscreenModalContextProvider>
                                                                    <FullscreenModalProvider>
                                                                      <PageIndexProvider>
                                                                        {children}
                                                                      </PageIndexProvider>
                                                                    </FullscreenModalProvider>
                                                                  </FullscreenModalContextProvider>
                                                                </DeleteGalleryModalProvider>
                                                              </DeleteGalleryModalContextProvider>
                                                            </DeleteGreetingModalProvider>
                                                          </DeleteGreetingModalContextProvider>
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
                    </MusicFormProvider>
                  </MusicModalContextProvider>
                </DateModalProvider>
              </DateModalContextProvider>
            </ShareFormProvider>
          </ShareModalContextProvider>
        </StoryContextProvider>
      </div>

      <div className="z-[500000] relative">
        <Toaster toastOptions={{
          className: "!bg-black !text-white !py-1 !px-2 !text-sm",
        }} />
      </div>
    </div>
  );
}