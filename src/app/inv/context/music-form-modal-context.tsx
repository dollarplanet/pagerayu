import {createContext, Dispatch, SetStateAction, useState} from "react";
import {useModal} from "./use-modal";

type PlayerControl = {
  playing: boolean,
  setPlaying: Dispatch<SetStateAction<boolean>>,
}

export const MusicModalContext = createContext<(ReturnType<typeof useModal> & PlayerControl ) | undefined>(undefined);

export function MusicModalContextProvider({children}: any) {
  const value = useModal();
  const [playing, setPlaying] = useState(false);

  return <MusicModalContext.Provider value={{...value, playing, setPlaying}}>{children}</MusicModalContext.Provider>;
}