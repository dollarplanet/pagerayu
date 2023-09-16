import {ReactNode} from "react";
import {FieldError, FieldErrorsImpl, Merge} from "react-hook-form";

type Props = {
  children?: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined | ReactNode,
  className?: string,
}

export default function InputErrorMessage(props: Props) {
  return (
    <div className={props.className}>
      <p className="text-sm font-semibold text-red-500 py-1">{props.children as ReactNode}</p>
    </div>
  );
}
