"use client";

import {InvitationCard} from "@/components/invitation-card";
import getByCreatorAction, {GetByCreatorAction} from "./get-by-creator-action";
import {useInView} from "framer-motion";
import {useState, useRef, useEffect} from "react";
import {SkeletonRect} from "@/components/skeleton-rect";

type Props = {
  query?: string,
}

export default function(props: GetByCreatorAction & Props) {
  const [data, setData] = useState(props.data ?? []);
  const [isDone, setIsDone] = useState(props.done ?? true);

  const ref = useRef(null);
  const loaderShowed = useInView(ref);

  async function getData() {
    const res = await getByCreatorAction({
      cursor: props.cursor ?? 0,
      query: props.query,
    });

    setIsDone(res.done ?? true);
    setData(prev => {
      return [...prev, ...(res.data ?? [])];
    });
  }

  useEffect(() => {
    if(loaderShowed) {
      getData();
    }
  }, [loaderShowed]);

  return (
    <div className='flex flex-col w-full mt-4 gap-2'>
      {data.map(function(value: any, index) {
        return <InvitationCard key={value.url} {...value} index={index + 1} />;
      })}

      <div className='w-full justify-center flex'>
        {!isDone && <div ref={ref} className='flex flex-col gap-2 w-full'>
          {[1, 2, 3, 4, 5].map(val => {
            return (
              <SkeletonRect key={val} className='h-[4em] w-full' />
            );
          })}
        </div>
        }
      </div>
    </div>
  );
}