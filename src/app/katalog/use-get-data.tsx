"use client";

import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getKatalog from "@/repositories/theme/get-katalog";
import {useEffect, useState} from "react";

export type KatalogResType = Awaited<ReturnType<typeof getKatalog>>;

export default function() {
  const [response, setResponse] = useState<ApiRes<KatalogResType>>({
    state: "loading",
  });

  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    try {
      setResponse({
        state: "loading",
      });
      const res = await api.get("/api/theme/katalog").json<any>();
      setResponse({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setResponse({
        state: "fail",
        message: err.message,
      });
    }
  }

  return {response, getData};
}