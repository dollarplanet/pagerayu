"use client";

import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";
import {getBadge} from "./get-badge-action";

export function useBadges() {
  const [unpaid, setUnpaid] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    getBadge()
      .then((res) => {
        if (!res) return;
        setUnpaid(res.unpaid);
      });
  }, [pathname]);

  return {unpaid};
}