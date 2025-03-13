"use client";

import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";
import {getBadge} from "./get-badge-action";

export function useBadges() {
  const [badge, setBadge] = useState({unpaid: 0, pending: 0});
  const pathname = usePathname();

  useEffect(() => {
    getBadge()
      .then((res) => {
        if (!res) return;
        setBadge({
          pending: res.pending,
          unpaid: res.unpaid,
        });
      });
  }, [pathname]);

  return badge;
}