import {AccordionHeader, AccordionItem, AccordionPanel} from "@fluentui/react-components";


type Props = {
  children: any,
  title: string,
  id: string,
  index: number,
  name?: string,
  last?: boolean,
  premium?: boolean,
};

export function Collapsible(props: Props): JSX.Element {
  // return (
  //   <div className="flex">
  //     <div className={`w-1 ${props.premium ? "bg-amber-500" : "bg-secondary"} ${(props.index == 1) && "mt-6"} ${props.last && "mb-6"}`} />
  //     <div className="avatar -ml-3 mt-5">
  //       <div className={`w-5 h-5 ${props.premium ? "bg-amber-500" : "bg-secondary"} ${props.premium ? "text-white" : "text-secondary-content"} text-[10px] font-bold text-center pt-[2px] rounded-full`}>
  //         {props.index}
  //       </div>
  //     </div>
  //     <div className="grow collapse collapse-arrow hover:bg-neutral/5">
  //       <input
  //         id={props.id}
  //         className="m-0 p-0" type="radio"
  //         onChange={(e) => props.state[1](e.target.id)}
  //         name={props.name ?? "accordion-1"}
  //         checked={props.state[0] === props.id} />
  //       <div className="collapse-title">
  //         <h2 className="m-0">{props.title}</h2>
  //       </div>
  //       <div className="collapse-content">
  //         <hr className="m-0 mb-4" />
  //         {props.children}
  //       </div>
  //     </div>
  //   </div>
  // );

  return (
    <div id={props.id} className="flex">
      <div className={`w-1 bg-red-600 -mr-6 ${(props.index == 1) && "mt-8"} ${props.last && "mb-4"}`} />

      <AccordionItem className="grow" value={props.index}>
        <AccordionHeader expandIcon={<div className="w-6 h-6 bg-red-600 rounded-2xl flex items-center justify-center text-sm text-white font-semibold">
          {props.index}
        </div>}>
          <span className="font-bold text-lg">
            {props.title}
          </span>
        </AccordionHeader>
        <AccordionPanel className="pl-6 pb-4 flex flex-col w-full gap-4">
          {props.children}
        </AccordionPanel>
      </AccordionItem>
    </div>
  );
}
