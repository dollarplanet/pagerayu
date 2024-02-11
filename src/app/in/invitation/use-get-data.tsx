"use client";

import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getByCreator from "@/repositories/server/invitation/get-by-creator";
import {useEffect, useRef, useState} from "react";

export type InvitationResType = Awaited<ReturnType<typeof getByCreator>>;

export default function() {
  const cursor = useRef(0);
  const still = useRef(true);
  const [response, setResponse] = useState<ApiRes<InvitationResType>>({
    state: "loading",
  });

  const [invitations, setInvitations] = useState<InvitationResType>([]);

  useEffect(() => {
    if (still.current) {
      getData();
    }
  }, []);

  useEffect(() => {
    const holder = invitations;
    setInvitations([...holder, ...(response.data ?? [])]);
  }, [response]);

  async function getData() {
    try {
      setResponse({
        state: "loading",
      });
      const res = await api.get(`/api/invitation/getter/by-creator?cursor=${cursor.current}`).json<any>();
      cursor.current = res.cursor;
      still.current = res.data.length > 0;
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

  return {invitations, response, getData, still};
}