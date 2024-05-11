"use client";

import {InvitationGetterByCreator} from "@/app/api/invitation/getter/by-creator/get";
import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import {useEffect, useRef, useState} from "react";

export default function() {
  const cursor = useRef(0);
  const done = useRef(true);
  const queryHolder = useRef(undefined as String | undefined);
  const [response, setResponse] = useState<ApiRes<InvitationGetterByCreator>>({
    state: "loading",
  });

  const [invitations, setInvitations] = useState<InvitationGetterByCreator>([]);

  useEffect(() => {
    if(done.current) {
      getData();
    }
  }, []);

  useEffect(() => {
    const holder = invitations;
    setInvitations([...holder, ...((response.data ?? []).filter(val => !holder.map(hol => hol.id).includes(val.id)))]);
  }, [response]);

  async function getData(query?: string) {
    try {      
      if (query != queryHolder.current) {
        cursor.current = 0;
      }

      if(cursor.current == 0) {
        setInvitations([]);
      }

      queryHolder.current = query;

      setResponse({
        state: "loading",
      });
      const res = await api.get(`/api/invitation/getter/by-creator?cursor=${cursor.current}` + (query ? `&query=${query}` : "")).json<any>();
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

  return {invitations, response, getData, done};
}