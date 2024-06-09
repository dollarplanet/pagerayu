"use client";

import {Button} from "@chakra-ui/react";
import {ReactNode} from "react";
import {useFormStatus} from "react-dom";

type Props = {
  children: ReactNode,
}

export function FormButton({children}: Props) {
  const {pending} = useFormStatus();

  return (
    <Button isLoading={pending} type="submit" colorScheme="teal">
      {children}
    </Button>
  );
}