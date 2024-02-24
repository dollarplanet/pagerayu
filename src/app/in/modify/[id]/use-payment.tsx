"use client";

import {ApiRes} from "@/models/api-res";
import getPayment from "@/repositories/invitation/get-payment";
import {useState} from "react";

export default function() {
  const [payment, setPayment] = useState<ApiRes<Awaited<ReturnType<typeof getPayment>>>>({
    state: "loading",
  });

  return {payment, setPayment};
}