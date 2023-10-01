import {timeHoursFromStamp} from "@/helpers/date_formatter";
import {useEffect, useState} from "react";
import {motion} from "framer-motion";
import {swipeRightProp} from "@/components/animation_props";

type Props = {
  dateStamp?: number,
  className?: string,
  static?: boolean,
};

export default function CountDown(props: Props) {
  if (!props.dateStamp) return undefined;

  const [stamp, setStamp] = useState(props.dateStamp - Date.now());

  useEffect(function() {
    const interval = setInterval(function() {
      setStamp(function(prev) {
        return (prev - 1000 > 0) ? prev - 1000 : 0;
      });
    }, 1000);

    return function() {
      clearInterval(interval);
    };
  }, []);

  return (
    <motion.div {...(!props.static && swipeRightProp)}>
      <p className={props.className}>{timeHoursFromStamp(stamp)}</p>
    </motion.div>
  );
}
