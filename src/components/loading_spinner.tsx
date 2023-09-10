import {ReactNode} from "react";

type Props = {
  children?: ReactNode,
  className?: string,
}

export default function LoadingSpinner(props: Props) {
  return (
    <div className={props.className}>
      <div className="flex flex-row items-center">
        <p className="text-teal-100 grow">{props.children}</p>
      </div>
    </div>
  );
}
