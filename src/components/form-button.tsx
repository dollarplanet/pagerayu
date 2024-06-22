"use client";

import {ReactNode} from "react";
import {useFormStatus} from "react-dom";
import Button from "./button";
import Spinner from "./spinner";

type Props = {
  children: ReactNode,
}

export default function({children}: Props) {
  const {pending} = useFormStatus();

  return (
    <Button type="submit">
      {pending ? <Spinner /> : children}
    </Button>
  );
}