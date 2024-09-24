"use client";

import {FullInvitation} from "../actions/get-full-invitation-action";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {BiSolidHandUp} from "react-icons/bi";
import {dateOnlyFormatted} from "@/helpers/date-formatter";
import deleteGreetingAction from "../actions/delete-greeting-action";
import {toast} from "react-hot-toast";


type Props = {
  url: string,
  greeting: Pick<FullInvitation, "greeting">["greeting"],  
  bg?: string,
  fg?: string,
}

export default function(props: Props) {
  const onDelete = async (greetingId: number) => {
    const answer =  prompt("Masukan password untuk menghapus");
    if (!answer) return;

    const error = await deleteGreetingAction(greetingId, answer, props.url);

    if (error) {
      toast.error(error);
    }
  };

  const onClick = () => {
    toast("Double click untuk menghapus", {
      className: `${props.bg ?? "bg-gray-300"} ${props.fg ?? "text-black"}`,
      duration: 1000,
      style: {
        backgroundColor: "black",
        color: "gray",
        fontSize: "12px",
        padding: "2px",
      }
    });
  };

  return (
    <div className={`w-full self-stretch relative animate-fadeIn ${props.fg ?? "text-black"}`}>
      <Slider className="w-full" centerMode={true} slidesToShow={1} autoplay={true} adaptiveHeight={true}>
        {props.greeting.map((greeting, index) => (
          <div key={index} className="px-2 pb-4" onDoubleClick={() => onDelete(greeting.id)} onClick={onClick}>
            <div className={`flex shadow-lg flex-col items-stretch rounded-xl w-full p-2 ${props.bg ??"bg-gray-200"} relative`}>
              <div className="flex flex-col items-start text-start">
                <p className="h-6 font-semibold text-sm">{greeting.writer}</p>
                <p className="h-6 text-xs italic">{dateOnlyFormatted(greeting.createdAt)}</p>
                <p className="text-lg mt-4">{greeting.description}</p>
                {greeting.present && <div className="mt-8 flex items-center justify-start gap-2 px-4 py-1 border border-gray-300 rounded-full">
                  <BiSolidHandUp />
                  <p className="text-sm">Akan menghadiri acara</p>
                </div>}
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}