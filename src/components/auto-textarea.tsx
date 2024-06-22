"use client";

import autosize from "autosize";
import {ComponentProps, useEffect, useRef} from "react";

export function AutoTextarea(props: ComponentProps<'textarea'> & {reg: string, form: any}) {
  const ref = useRef();
  useEffect(() => {
    autosize(ref.current as any);
    return () => {
      // eslint-disable-next-line import/no-named-as-default-member
      autosize.destroy(ref.current as any);
    };
  }, []);

  return (
    <textarea
      ref={ref}
      {...props.form.register(props.reg)}
      {...props} />
  );
}