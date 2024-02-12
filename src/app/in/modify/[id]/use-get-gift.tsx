"use client";

import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getGift from "@/repositories/server/invitation/get-gift";
import {useEffect, useState} from "react";

export default function(id: number) {
  const [gift, setGift] = useState<ApiRes<Awaited<ReturnType<typeof getGift>>>>({
    state: "loading",
  });

  useEffect(() => {
    getGiftData();
  }, []);

  async function getGiftData() {
    try {
      setGift({
        state: "loading",
      });
      const res = await api.get(`/api/invitation/getter/gift?id=${id}`).json<any>();
      setGift({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setGift({
        state: "fail",
        message: err.message,
      });
    }
  }

  return {gift, getGiftData};
}