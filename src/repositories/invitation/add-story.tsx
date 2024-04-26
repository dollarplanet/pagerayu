import {prismaServer} from "@/helpers/db";
import {zodAddStory} from "@/zods/zod-add-story";
import {z} from "zod";

/**
 * Menambahkan cerita baru ke dalam undangan.
 * 
 * @param {Props} props - Objek yang berisi data cerita baru.
 */

export default async function(props: z.infer<typeof zodAddStory>) {
  await prismaServer.invitation_story.create({
    data: props,
  });
}