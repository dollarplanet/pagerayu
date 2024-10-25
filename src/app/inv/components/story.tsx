"use client";

import {story} from "@prisma/client";
import Image from "next/image";
import {toast} from "react-hot-toast";
import {deleteStoryAction} from "../actions/delete-story-action";
import {Carousel} from "react-responsive-3d-carousel";
import {useContext} from "react";
import {StoryContext} from "../context/story-context";

type Props = {
  data: story[],
  edit?: boolean,
}

export default function(props: Props) {
  const {index, setIndex} = useContext(StoryContext)!;

  const handleDelete = async (id: number) => {
    if(confirm("Apakah Anda yakin ingin menghapus story ini?")) {
      const error = await deleteStoryAction(id);

      if(error) {
        toast.error(error);
      }
    }
  };

  return (
    <div className="w-full h-full animate-fadeIn">
      <Carousel startIndex={index} onChange={setIndex} onClickCenteredItem={(index) => props.edit && handleDelete(props.data[index].id)} transitionTime={2000} interval={5000} pauseOnHover={false} autoPlay={!props.edit} height="100%" showArrows={props.edit} selectable={false} showIndicators={false} showStatus={false}>
        {props.data.map((image, index) => (
          <div key={index} className="w-full h-full relative bg-white">
            {props.edit && <div className="absolute h-full w-full flex items-start pt-32 justify-center top-0 z-50 right-2 text-white text-xs">
              <p className=" px-4 py-1 bg-red-700/50">Klik gambar untuk menghapus</p>
            </div>}
            <Image key={index} onDragStart={e => e.preventDefault()} width={0} height={0} className="object-cover w-full h-full z-[5000]" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + image.src} alt={`example-image-${index}`} />
          </div>
        ))}
      </Carousel>

      <div className="absolute bottom-20% left-0 pr-4">
        <div className="bg-white p-8 text-left font-medium leading-6">
          <p>{props.data[index].description}</p>
        </div>
      </div>
    </div>
  );
}