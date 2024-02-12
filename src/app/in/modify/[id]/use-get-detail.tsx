"use client";

import {api} from "@/helpers/api";
import {toViewFormat} from "@/helpers/date-formatter";
import {ApiRes} from "@/models/api-res";
import getDetail from "@/repositories/server/invitation/get-detail";
import {useEffect, useState} from "react";

export default function(id: number) {
  const [detail, setDetail] = useState<ApiRes<Awaited<ReturnType<typeof getDetail>>>>({
    state: "loading",
  });

  useEffect(() => {
    getDetailData();
  }, []);

  async function getDetailData() {
    try {
      setDetail({
        state: "loading",
      });
      const res = await api.get(`/api/invitation/getter/detail?id=${id}`).json<any>();
      res.data.reception_at = toViewFormat(res.data.reception_at);
      res.data.contract_at = toViewFormat(res.data.contract_at);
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

  return {detail, getDetailData};
}