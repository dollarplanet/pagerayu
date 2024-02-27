"use client";

import {api} from "@/helpers/api";
import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";

export default function() {
  const [unpaid, setUnpaid] = useState(0);
  const [invoice, setInvoice] = useState(0);
  const pathname = usePathname();
  const [all, setAll] = useState(0);

  useEffect(() => {
    api.get("/api/info/badges")
      .json<any>()
      .then((res) => {
        setUnpaid(res.data.unpaid);
        setInvoice(res.data.invoice);
        setAll(res.data.unpaid + res.data.invoice + 0);
      });
  }, [pathname]);

  return {unpaid, invoice, all};
}