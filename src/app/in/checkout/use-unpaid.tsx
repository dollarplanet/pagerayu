import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getUnpaid from "@/repositories/invitation/get-unpaid";
import {useEffect, useState} from "react";

export default async function() {
  const [unpaid, setUnpaid] = useState<ApiRes<ReturnType<Awaited<typeof getUnpaid>>>>({
    state: "loading",
  });

  const getUnpaidData = async () => {
    try {
      setUnpaid({
        state: "loading",
      });

      const res = await api.get("/api/invitation/getter/unpaid").json<any>();
      setUnpaid({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setUnpaid({
        state: "fail",
        message: err.message,
      });
    }
  };

  useEffect(() => {
    getUnpaidData();
  }, []);

  return {unpaid, setUnpaid};
}