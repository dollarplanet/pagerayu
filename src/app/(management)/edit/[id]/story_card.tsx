import {Kisah} from "@/models/kisah";
import {BiSolidTrash} from "react-icons/bi";

type Props = {
  story: Kisah,
  index: number,
  deleteStory: (n: number) => void,
}

export function StoryCard(props: Props) {
  return (
    <div className="card card-compact shadow-md glass bg-accent/30 my-4">
      <div className="card-body">
        <div className="flex">
          <div className="grow">
            <span className="card-title">{props.story.judul}</span>
            <span>{props.story.deskripsi}</span>
          </div>
          <button onClick={() => props.deleteStory(props.index)} type="button" className="bg-transparent border-none card-actions justify-end text-red-500">
            <BiSolidTrash size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
