"use client";

import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getStories from "@/repositories/server/invitation/get-stories";
import {useEffect, useState} from "react";

export default function(id: number) {
  const [story, setStory] = useState<ApiRes<Awaited<ReturnType<typeof getStories>>>>({
    state: "loading",
  });

  useEffect(() => {
    getStoryData();
  }, []);

  async function getStoryData() {
    try {
      setStory({
        state: "loading",
      });
      const res = await api.get(`/api/invitation/getter/story?id=${id}`).json<any>();
      setStory({
        state: "success",
        data: res.data,
      });
    } catch(err: any) {
      setStory({
        state: "fail",
        message: err.message,
      });
    }
  }

  return {story, getStoryData};
}