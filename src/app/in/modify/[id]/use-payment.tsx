"use client";

import {InvitationGetterPayment} from "@/app/api/invitation/getter/payment/get";
import {ApiRes} from "@/models/api-res";
import {useState} from "react";

export default function() {
  const [payment, setPayment] = useState<ApiRes<InvitationGetterPayment>>({
    state: "loading",
  });

  return {payment, setPayment};
}