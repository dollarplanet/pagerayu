"use client";

import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import getStories from "@/repositories/server/invitation/get-stories";
import {zodAddStory} from "@/zods/zod-add-story";
import {useEffect, useState} from "react";
import {z} from "zod";

export default function(id: number, callback: () => void) {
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

  async function addStory(data: z.infer<typeof zodAddStory>) {
    try {
      setStory({
        state: "loading",
        data: story.data,
      });
      await api.post("/api/invitation/update/story", {
        json: data,
      }); 
      const res = await api.get(`/api/invitation/getter/story?id=${id}`).json<any>();
      setStory({
        state: "success",
        data: res.data,
      });
      callback();
    } catch(err: any) {
      setStory({
        state: "fail",
        message: err.message,
      });
    }
  }

  async function deleteStory(id: string, inv_id: number) {
    try {
      setStory({
        state: "loading",
        data: story.data,
      });
      await api.delete("/api/invitation/update/story", {
        json: {
          id: id,
        },
      }); 
      const res = await api.get(`/api/invitation/getter/story?id=${inv_id}`).json<any>();
      setStory({
        state: "success",
        data: res.data,
      });
      callback();
    } catch(err: any) {
      setStory({
        state: "fail",
        message: err.message,
      });
    }
  }

  return {story, getStoryData, addStory, deleteStory};
}