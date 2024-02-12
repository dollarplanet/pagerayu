"use client";

import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getPayment from "@/repositories/server/invitation/get-payment";
import {useEffect, useState} from "react";

export default function() {
  const [payment, setPayment] = useState<ApiRes<Awaited<ReturnType<typeof getPayment>>>>({
    state: "loading",
  });

  useEffect(() => {
    getPaymentData();
  }, []);

  async function getPaymentData() {
    try {
      setPayment({
        state: "loading",
      });
      const res = await api.get("/api/invitation/getter/payment").json<any>();
      setPayment({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setPayment({
        state: "fail",
        message: err.message,
      });
    }
  }

  return payment;
}