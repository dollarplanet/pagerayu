import {ErrorMessage} from "@hookform/error-message";
import {ComponentProps} from "react";

export default function(props: ComponentProps<typeof ErrorMessage>) {
  return (
    <ErrorMessage {...props} render={({message}) => <p className="text-orange-600 text-sm self-start text-left">{message}</p>} />
  );
}