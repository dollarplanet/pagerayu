import {ReactNode} from "react";
import {FieldError, FieldErrorsImpl, Merge} from "react-hook-form";

type Props = {
  children?: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined | ReactNode,
  className?: string,
}

export default function InputErrorMessage(props: Props) {
  return (
    <div className={props.className}>
      <p className="text-sm my-1 font-semibold text-error">{props.children as ReactNode}</p>
    </div>
  );
}
