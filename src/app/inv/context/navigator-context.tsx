import {createContext, Dispatch, SetStateAction, useState} from "react";

type State = {
  value: boolean;
  set: Dispatch<SetStateAction<boolean>>;
}

type NavigatorContextType = {
  sec1: State;
  sec2: State;
  sec3: State;
  sec4: State;
  sec5: State;
  sec6: State;
  sec7: State;
}

export const NavigatorContext = createContext<NavigatorContextType | undefined>(undefined);

export function NavigatorProvider({children}: {children: React.ReactNode}) {
  const [sec1, setSec1] = useState(false);
  const [sec2, setSec2] = useState(false);
  const [sec3, setSec3] = useState(false);
  const [sec4, setSec4] = useState(false);
  const [sec5, setSec5] = useState(false);
  const [sec6, setSec6] = useState(false);
  const [sec7, setSec7] = useState(false);

  return (
    <NavigatorContext.Provider value={{
      sec1: {value: sec1, set: setSec1},
      sec2: {value: sec2, set: setSec2},
      sec3: {value: sec3, set: setSec3},
      sec4: {value: sec4, set: setSec4},
      sec5: {value: sec5, set: setSec5},
      sec6: {value: sec6, set: setSec6},
      sec7: {value: sec7, set: setSec7},
    }}>
      {children}
    </NavigatorContext.Provider>
  );
}