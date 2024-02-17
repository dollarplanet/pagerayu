"use client";

import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getGift from "@/repositories/server/invitation/get-gift";
import {zodAddPayment} from "@/zods/zod-add-payment";
import {useEffect, useState} from "react";
import {z} from "zod";

export default function(id: number, callback: () => void) {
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

  async function addGift(data: z.infer<typeof zodAddPayment>) {
    try {
      setGift({
        state: "loading",
        data: gift.data,
      });
      await api.post("/api/invitation/update/gift", {
        json: data,
      }); 
      const res = await api.get(`/api/invitation/getter/gift?id=${id}`).json<any>();
      setGift({
        state: "success",
        data: res.data,
      });
      callback();
    } catch(err: any) {
      setGift({
        state: "fail",
        message: err.message,
      });
    }
  }

  async function deleteGift(id: string, inv_id: number) {
    try {
      setGift({
        state: "loading",
        data: gift.data,
      });
      await api.delete("/api/invitation/update/gift", {
        json: {
          id: id,
        },
      }); 
      const res = await api.get(`/api/invitation/getter/gift?id=${inv_id}`).json<any>();
      setGift({
        state: "success",
        data: res.data,
      });
      callback();
    } catch(err: any) {
      setGift({
        state: "fail",
        message: err.message,
      });
    }
  }

  return {gift, getGiftData, addGift, deleteGift};
}