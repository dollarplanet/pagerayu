"use client";

import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getByCreator from "@/repositories/invoice/get-by-creator";
import {useEffect, useRef, useState} from "react";

export type InvitationResType = Awaited<ReturnType<typeof getByCreator>>;

export default function() {
  const cursor = useRef(0);
  const done = useRef(true);
  const [response, setResponse] = useState<ApiRes<InvitationResType>>({
    state: "loading",
  });

  const [invoices, setInvoices] = useState<InvitationResType["success"]>([]);

  useEffect(() => {
    if (done.current) {
      getData();
    }
  }, []);

  useEffect(() => {
    const holder = invoices;
    setInvoices([...holder, ...(response.data?.success ?? [])]);
  }, [response]);

  async function getData() {
    try {
      if (cursor.current == 0) {
        setInvoices([]);
      }
      
      setResponse({
        state: "loading",
      });
      const res = await api.get(`/api/invoice?cursor=${cursor.current}`).json<any>();
      cursor.current = res.cursor;
      done.current = res.done;
      setResponse({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setResponse({
        state: "fail",
        message: err.message,
      });
    }
  }

  return {invoices, response, getData, done};
}