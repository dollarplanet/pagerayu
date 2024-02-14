import {z} from "zod";

const schema = {
  title: z.string().min(1, "Silakan isi judul story"),
  description: z.string({
    required_error: "Silakan isi keterangan",
  }).min(1, "Silakan isi keterangan"),
};

export const zodAddStoryForm = z.object(schema);

export const zodAddStory = z.object({
  inv_id: z.number(),
  ...schema,
});