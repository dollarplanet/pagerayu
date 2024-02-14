"use client";

import {Textarea, TextareaProps} from "@chakra-ui/react";
import autosize from "autosize";
import {useEffect, useRef} from "react";

export function AutoTextarea(props: TextareaProps & {reg: string, form: any}) {
  const ref = useRef();
  useEffect(() => {
    autosize(ref.current as any);
    return () => {
      // eslint-disable-next-line import/no-named-as-default-member
      autosize.destroy(ref.current as any);
    };
  }, []);

  return (
    <Textarea
      ref={ref}
      {...props.form.register(props.reg)}
      {...props} />
  );
}