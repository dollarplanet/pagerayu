"use client";

import {InvoiceGet} from "@/app/api/invoice/get";
import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import {useEffect, useRef, useState} from "react";

export default function() {
  const cursor = useRef(0);
  const done = useRef(true);
  const [response, setResponse] = useState<ApiRes<InvoiceGet>>({
    state: "loading",
  });

  const [invoices, setInvoices] = useState<InvoiceGet["success"]>([]);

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