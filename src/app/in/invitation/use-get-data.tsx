"use client";

import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getByCreator from "@/repositories/server/invitation/get-by-creator";
import {useEffect, useRef, useState} from "react";

export type InvitationResType = Awaited<ReturnType<typeof getByCreator>>;

export default function() {
  const cursor = useRef(0);
  const done = useRef(true);
  const [response, setResponse] = useState<ApiRes<InvitationResType>>({
    state: "loading",
  });

  const [invitations, setInvitations] = useState<InvitationResType>([]);

  useEffect(() => {
    if (done.current) {
      getData();
    }
  }, []);

  useEffect(() => {
    const holder = invitations;
    setInvitations([...holder, ...(response.data ?? [])]);
  }, [response]);

  async function getData() {
    try {
      if (cursor.current == 0) {
        setInvitations([]);
      }
      
      setResponse({
        state: "loading",
      });
      const res = await api.get(`/api/invitation/getter/by-creator?cursor=${cursor.current}`).json<any>();
      cursor.current = res.cursor;
      done.current = res.done;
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

  async function searchData(query: string) {
    try {
      done.current = true;
      cursor.current = 0;
      setInvitations([]);
      setResponse({
        state: "loading",
      });
      const res = await api.get(`/api/invitation/getter/search-by-creator?query=${query}`).json<any>();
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

  return {invitations, response, getData, done, searchData};
}