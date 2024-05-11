import {InvitationGetterUnpaid} from "@/app/api/invitation/getter/unpaid/get";
import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import {useEffect, useState} from "react";

export default function() {
  const [checkout, setCheckout] = useState<ApiRes<string>>({
    state: "success",
  });
  const [unpaid, setUnpaid] = useState<ApiRes<InvitationGetterUnpaid>>({
    state: "loading",
  });
  const [selected, setSelected] = useState<(number)[]>([]);

  const getUnpaidData = async () => {
    try {
      setUnpaid({
        state: "loading",
      });

      const res = await api.get("/api/invitation/getter/unpaid").text();
      setUnpaid({
        state: "success",
        data: JSON.parse(res).data,
      });
    } catch(err: any) {
      setUnpaid({
        state: "fail",
        message: err.message,
      });
    }
  };

  const checkoutNow = async (selected: (number)[]) => {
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