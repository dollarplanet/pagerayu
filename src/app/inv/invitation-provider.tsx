"use client";

import IconButton from "@/components/icon-button";
import {useInView} from "framer-motion";
import {useEffect, useRef, useState} from "react";
import {BiBook} from "react-icons/bi";
import {EditProvider} from "./edit-context";

type Props = {
  children: React.ReactNode;
  Cover: () => React.ReactNode;
}

export default function({children, Cover}: Props) {
  const coverRef = useRef(undefined);
  const [coverShown, setCoverShown] = useState(true);
  const coverInView = useInView(coverRef as any);

  useEffect(() => setCoverShown(coverInView), [coverInView]);

  return (
    <EditProvider>
      <div className="flex h-screen">
        <div className="hidden md:block w-full md:w-0 h-full flex-1">
          <Cover />
        </div>

        <div className={`scroll-auto snap-mandatory bg-white h-full w-full md:w-[500px] overflow-x-clip overflow-y-scroll ${coverShown ? "snap-y" : "snap-none"}`}>
          <div className="flex flex-row md:flex-col fixed bottom-0 right-0 md:right-[500px] p-4 w-full md:w-20 h-20 md:h-screen z-30 items-center">
            <div className="flex justify-center items-center rounded-full bg-orange-800 w-10 h-10">
              <IconButton className="bg-transparent hover:bg-transparent max-h-2 text-[1rem]"><BiBook /></IconButton>
            </div>

            <div className="flex-1" />

            <div className="flex items-center justify-center h-10 w-auto md:h-auto md:w-10 flex-row md:flex-col rounded-full bg-orange-800 px-2 py-0 md:px-0 md:py-2">
              <IconButton className="bg-transparent hover:bg-transparent max-h-2 text-[1rem]"><BiBook /></IconButton>
              <IconButton className="bg-transparent hover:bg-transparent max-h-2 text-[1rem]"><BiBook /></IconButton>
              <IconButton className="bg-transparent hover:bg-transparent max-h-2 text-[1rem]"><BiBook /></IconButton>
              <IconButton className="bg-transparent hover:bg-transparent max-h-2 text-[1rem]"><BiBook /></IconButton>
              <IconButton className="bg-transparent hover:bg-transparent max-h-2 text-[1rem]"><BiBook /></IconButton>
            </div>
          </div>

          <div className="overflow-clip block md:hidden snap-start h-full flex-1" ref={coverRef as any}>
            <Cover />
          </div>

          <div className="snap-start">{children}</div>
        </div>
      </div>
    </EditProvider>
  );
}