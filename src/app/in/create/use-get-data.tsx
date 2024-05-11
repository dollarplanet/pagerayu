"use client";

import {api} from "@/helpers/api";
import {ArrayElement} from "@/helpers/utils";
import {ApiRes} from "@/models/api-res";
import getKatalog from "@/repositories/theme/get-katalog";
import {useToast} from "@chakra-ui/react";
import {useSearchParams} from "next/navigation";
import {useEffect, useState} from "react";

export type KatalogResType = ArrayElement<Awaited<ReturnType<typeof getKatalog>>>;

export default function() {
  const [response, setResponse] = useState<ApiRes<KatalogResType>>({
    state: "loading",
  });
  const params = useSearchParams();
  const toast = useToast();

  useEffect(() => {
    getData();
  }, [params]);

  async function getData() {
    try {
      setResponse({
        state: "loading",
      });
      toast({
        description: "Memuat data tema",
        status: "loading",
      });
      const res = await api.get("/api/theme?id=" + params.get("id")).json<any>();
      setResponse({
        state: "success",
        data: res.data[0],
      });
    } catch(err: any) {
      setResponse({
        state: "fail",
        message: err.message,
      });
    } finally {
      toast.closeAll();
    }
  }

  return {response, getData};
}