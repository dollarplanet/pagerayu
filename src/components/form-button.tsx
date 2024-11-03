"use client";

import {ReactNode} from "react";
import {useFormStatus} from "react-dom";
import {Button} from "./button";
import {Spinner} from "./spinner";

type Props = {
  children: ReactNode,
}

export function FormButton({children}: Props) {
  const {pending} = useFormStatus();

  return (
    <Button disabled={pending} className="flex items-center gap-2 disabled:bg-gray-400" type="submit">
      {pending && <Spinner className="p-2" />}
      {children}
    </Button>
  );
}