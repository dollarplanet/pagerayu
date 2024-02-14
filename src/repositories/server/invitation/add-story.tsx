import {prismaServer} from "@/helpers/db";
import {zodAddStory} from "@/zods/zod-add-story";
import {z} from "zod";

/**
 * Tambah story berdasarkan inv id
 */
export default async function(props: z.infer<typeof zodAddStory>) {
  await prismaServer.invitation_story.create({
    data: props,
  });
}