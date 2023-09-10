import {ReactNode} from "react";

type Props = {
  children?: ReactNode,
  className?: string,
}

export default function InputSuccessMessage(props: Props) {
  return (
    <div className={props.className}>
      <p className="text-sm font-semibold text-green-500">{props.children}</p>
    </div>
  );
}
