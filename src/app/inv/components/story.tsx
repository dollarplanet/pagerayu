"use client";

import IconButton from "@/components/icon-button";
import {story} from "@prisma/client";
import Image from "next/image";
import {BiTrash} from "react-icons/bi";
import {toast} from "react-hot-toast";
import deleteStoryAction from "../actions/delete-story-action";

type Props = {
  stories: story[],
  bgImage?: string,
  edit?: boolean,
}

export default function(props: Props) {
  const handleDelete = async (id: number) => {
    if(confirm("Apakah Anda yakin ingin menghapus story ini?")) {
      const error = await deleteStoryAction(id);

      if(error) {
        toast.error(error);
      }
    }
  };

  return (
    <div className="flex flex-col items-stretch w-full gap-4">
      {props.stories.map((story) => {
        return (
          <div key={story.id} className="shadow-lg rounded-xl overflow-clip relative">
            {props.bgImage && <Image fill alt="cover" className="object-cover object-top" src={props.bgImage} />}

            <div className="p-8 flex flex-col gap-4 items-center text-center relative">
              <Image className="rounded-lg w-full" alt="image" width={story.width} height={story.height} src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + story.src} />
              <p className="text-center text-sm">{story.description}</p>
            </div>


            {props.edit && <IconButton onClick={() => handleDelete(story.id)} className="absolute right-0 top-0 text-white rounded-full !bg-red-600 hover:!bg-red-500">
              <BiTrash />
            </IconButton>}
          </div>
        );
      })}
    </div>
  );
}