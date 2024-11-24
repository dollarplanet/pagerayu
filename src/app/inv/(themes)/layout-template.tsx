"use client";

import { Toaster } from "react-hot-toast";
import { PageIndexProvider } from "../context/page-index-context";
import { GalleryContextProvider } from "../context/gallery-context";
import { MusicModalContextProvider } from "../context/music-form-modal-context";
import { MusicFormProvider } from "../components/music-form-provider";
import { ShareModalContextProvider } from "../context/share-modal-context";
import { ShareFormProvider } from "../components/share-form-provider";
import { StoryContextProvider } from "../context/story-context";
import { FullscreenModalContextProvider } from "../context/fullscreen-modal-context";
import { FullscreenModalProvider } from "../components/fullscreen-modal-provider";
import { DeleteGreetingModalContextProvider } from "../context/delete-greeting-modal-context";
import { DeleteGreetingModalProvider } from "../components/delete-greeting-modal-provider";
import { GiftFormModalContextProvider } from "../context/gift-form-modal-context";
import { GreetingModalContextProvider } from "../context/greeting-modal-context";
import { GreetingFormProvider } from "../components/greeting-form-provider";
import { DeleteModalProvider } from "../components/delete-modal-provider";
import { DeleteModalContextProvider } from "../context/delete-modal-context";
import { ScreenContextProvider } from "../context/screen-context";

export function LayoutTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full h-full">
      <div className="relative z-10">
        <ScreenContextProvider>
          <StoryContextProvider>
            <ShareModalContextProvider>
              <ShareFormProvider>
                <MusicModalContextProvider>
                  <MusicFormProvider>
                    <GalleryContextProvider>
                      <DeleteGreetingModalContextProvider>
                        <DeleteGreetingModalProvider>
                          <FullscreenModalContextProvider>
                            <FullscreenModalProvider>
                              <PageIndexProvider>
                                <GiftFormModalContextProvider>
                                  <GreetingModalContextProvider>
                                    <GreetingFormProvider>
                                      <DeleteModalContextProvider>
                                        <DeleteModalProvider>
                                          {children}
                                        </DeleteModalProvider>
                                      </DeleteModalContextProvider>
                                    </GreetingFormProvider>
                                  </GreetingModalContextProvider>
                                </GiftFormModalContextProvider>
                              </PageIndexProvider>
                            </FullscreenModalProvider>
                          </FullscreenModalContextProvider>
                        </DeleteGreetingModalProvider>
                      </DeleteGreetingModalContextProvider>
                    </GalleryContextProvider>
                  </MusicFormProvider>
                </MusicModalContextProvider>
              </ShareFormProvider>
            </ShareModalContextProvider>
          </StoryContextProvider>
        </ScreenContextProvider>
      </div>

      <div className="z-[500000] relative">
        <Toaster toastOptions={{
          className: "!bg-black !text-white !py-1 !px-2 !text-sm",
        }} />
      </div>
    </div>
  );
}