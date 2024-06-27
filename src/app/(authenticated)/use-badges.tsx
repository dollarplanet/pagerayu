"use client";

import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";
import {getBadge} from "./get-badge-action";

export default function() {
  const [unpaid, setUnpaid] = useState(0);
  const [invoice, setInvoice] = useState(0);
  const pathname = usePathname();
  const [all, setAll] = useState(0);

  useEffect(() => {
    getBadge()
      .then((res) => {
        if (!res) return;
        setUnpaid(res.unpaid);
        setInvoice(res.invoice);
        setAll(res.unpaid + res.invoice + 0);
      });
  }, [pathname]);

  return {unpaid, invoice, all};
}