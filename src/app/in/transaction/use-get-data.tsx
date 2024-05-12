"use client";

import {InvoiceGet} from "@/app/api/invoice/get";
import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import {useToast} from "@chakra-ui/react";
import {useEffect, useRef, useState} from "react";

export default function() {
  const cursor = useRef(0);
  const done = useRef(true);
  const queryHolder = useRef(undefined as String | undefined);
  const [response, setResponse] = useState<ApiRes<InvoiceGet>>({
    state: "loading",
  });
  const toast = useToast();

  const [invoices, setInvoices] = useState<InvoiceGet["success"]>([]);

  useEffect(() => {
    if(done.current) {
      getData();
    }
  }, []);

  useEffect(() => {
    const holder = invoices;
    setInvoices([...holder, ...((response.data?.success ?? []).filter(val => !holder.map(hol => hol.id).includes(val.id)))]);
  }, [response]);

  async function getData(query?: string) {
    try {    
      if (query != queryHolder.current) {
        cursor.current = 0;
      }
      if(cursor.current == 0) {
        setInvoices([]);
      }
      queryHolder.current = query;

      setResponse({
        state: "loading",
      });
      toast({
        description: "Memuat data transaksi",
        status: "loading",
        duration: null,
      });
      const res = await api.get(`/api/invoice?cursor=${cursor.current}` + (query ? `&query=${query}` : "")).json<any>();
      cursor.current = res.cursor;
      done.current = res.done;
      setResponse({
        state: "success",
        data: res.data,
      });
      toast.closeAll();
    } catch(err: any) {
      setResponse({
        state: "fail",
        message: err.message,
      });
      toast.closeAll();
      toast({
        description: err.message,
        status: "error",
      });
    }
  }

  return {invoices, response, getData, done};
}