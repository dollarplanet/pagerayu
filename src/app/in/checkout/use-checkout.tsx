import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getUnpaid from "@/repositories/invitation/get-unpaid";
import {useEffect, useState} from "react";
import json from "json-bigint";

export default function() {
  const [checkout, setCheckout] = useState<ApiRes<string>>({
    state: "success",
  });
  const [unpaid, setUnpaid] = useState<ApiRes<Awaited<ReturnType<typeof getUnpaid>>>>({
    state: "loading",
  });
  const [selected, setSelected] = useState<(bigint | number)[]>([]);

  const getUnpaidData = async () => {
    try {
      setUnpaid({
        state: "loading",
      });
      await new Promise( resolve => setTimeout(resolve, 3000) );

      const res = await api.get("/api/invitation/getter/unpaid").text();
      setUnpaid({
        state: "success",
        data: json.parse(res).data,
      });
    } catch(err: any) {
      setUnpaid({
        state: "fail",
        message: err.message,
      });
    }
  };

  const checkoutNow = async (selected: (bigint | number)[]) => {
    try {
      setCheckout({
        state: "loading",
      });

      const res = await api.post("/api/invitation/checkout", {
        json: {
          invitations: selected.map((val) => val.toString()),
        },
      }).json<any>();
      setSelected([]);
      getUnpaidData();
      setCheckout({
        state: "success",
        data: res.url,
      });
    } catch(err: any) {
      setCheckout({
        state: "fail",
        message: err.message,
      });
    }
  };

  useEffect(() => {
    getUnpaidData();
  }, []);

  return {checkout, checkoutNow, unpaid, setUnpaid, selected, setSelected};
}