'use client';

import {doubleNumber} from "@/helpers/date-formatter";
import {useTimer} from "react-timer-hook";

export function HourCountdown(props: {expiryTimestamp: Date}) {
  const {hours, minutes, seconds} = useTimer({
    expiryTimestamp: props.expiryTimestamp,
  });

  return (
    <>
      <div className="flex text-gray-400 text-xl font-bold gap-2">
        <span>{doubleNumber(hours)}</span>
        <span>:</span>
        <span>{doubleNumber(minutes)}</span>
        <span>:</span>
        <span className="text-gray-600">{doubleNumber(seconds)}</span>
      </div>
    </>
  );
}