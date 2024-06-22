import {Inknut_Antiqua, Irish_Grover} from "next/font/google";
import {BiMouse} from "react-icons/bi";

const inknut = Inknut_Antiqua({weight: "400", subsets: ["latin"]});
const irish = Irish_Grover({weight: "400", subsets: ["latin"]});

export default function() {
  return (
    <div className="z-50 md:z-10 relative bg-[url('/dummy/one.jpg')] h-full bg-cover bg-center">
      <div className="absolute top-0 h-[20vh] w-full bg-gradient-to-t from-transparent to-black"/>
      <div className="absolute bottom-0 h-[40vh] w-full bg-gradient-to-b from-transparent to-white" />

      <div className={`${inknut.className} flex flex-col h-full p-8 items-center`}>
        <div className="flex flex-col items-center text-center text-white z-10">
          <p>The Wedding Of</p>
          <p className={`${irish.className} text-3xl`}>Andini & Fuad</p>
          <p>06.10.2024</p>
        </div>

        <div className="flex-1" />
        
        <div className="flex flex-col items-center text-center text-black z-10">
          <p>Kepada Yth.</p>
          <p className="text-xl font-bold">Budi Rahmatuloh 12A1</p>
        </div>

        <div className="md:hidden flex mb-8 z-10 text-black h-32 items-center gap-2">
          <BiMouse size="1.5rem"/>
          <p>Scroll</p>
        </div>
      </div>
    </div>
  );
}