"use client";

import {InvitationGetterDetail} from "@/app/api/invitation/getter/detail/get";
import {api} from "@/helpers/api";
import {toViewFormat} from "@/helpers/date-formatter";
import {ApiRes} from "@/models/api-res";
import {zodDetail} from "@/zods/zod-invitation-detail";
import {useState} from "react";
import {z} from "zod";

export default function(id: number) {
  const [detail, setDetail] = useState<ApiRes<InvitationGetterDetail>>({
    state: "loading",
  });

  async function getDetailData() {
    try {
      setDetail({
        state: "loading",
      });
      const res = await api.get(`/api/invitation/getter/detail?id=${id}`).json<any>();
      res.data.receptionAt = toViewFormat(res.data.receptionAt);
      res.data.contractAt = toViewFormat(res.data.contractAt);
      setDetail({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setDetail({
        state: "fail",
        message: err.message,
      });
    }
  }

  async function updateDetail(data: z.infer<typeof zodDetail>) {
    try {
      setDetail({
        state: "loading",
        data: {
          ...detail.data,
          ...data,
        } as any,
      });
      await api.put("/api/invitation/manage", {
        json: data,
      }); 
      const res = await api.get(`/api/invitation/getter/detail?id=${id}`).json<any>();
      res.data.receptionAt = toViewFormat(res.data.receptionAt);
      res.data.contractAt = toViewFormat(res.data.contractAt);
      setDetail({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setDetail({
        state: "fail",
        message: err.message,
      });
    }
  }

  return {detail, getDetailData, updateDetail, setDetail};
}