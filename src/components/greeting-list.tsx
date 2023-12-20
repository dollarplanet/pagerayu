import {GreetingCardContract} from "@/models/greeting-card-contract";
import {useGreetingSnap as useGreetingSnapDI} from "@/repositories/client/invitation-repo";
import {motion} from "framer-motion";
import {swipeLeftProp, swipeRightProp} from "@/components/animation-props";
import {indonesianFormatShorted} from "@/helpers/date-formatter";
import {Greeting} from "@/models/greeting";

type Props = {
  id: string,
  Wrapper: GreetingCardContract,
  decorator?: string,
  useGreetingSnap?: (id: string) => Greeting[],
};

export function GreetingList({id, Wrapper, decorator, useGreetingSnap = useGreetingSnapDI}: Props) {
  const greetings = useGreetingSnap(id);

  return (
    <div className="flex flex-col gap-9 p-2">
      {greetings.map(function(value, index) {
        const onRight = index % 2 == 0;
        return ((
          <div key={index} className={`w-full ${onRight ? "pl-20" : "pr-20"}`}>
            <motion.div {...(onRight ? swipeLeftProp : swipeRightProp)}>
              <Wrapper decorator={decorator} onRight={onRight}>
                <p>{value.description}</p>
                <p className="text-[10px] mt-4">Dari <span className="font-bold text-xs">{value.writer}</span> - {indonesianFormatShorted(value.createDate?.getMilliseconds() ?? 0)}</p>
              </Wrapper>
            </motion.div>
          </div>
        ));
      })}
    </div>
  );
}
