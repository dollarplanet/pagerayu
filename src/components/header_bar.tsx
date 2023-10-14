import Image from "next/image";
import {BiCategory} from "react-icons/bi";

type Props = {
  menuOnClick: () => void,
}

export default function HeaderBar(props: Props) {
  return (
    <div className="w-screen md:hidden shadow-lg shadow-black/10 bg-white">
      <div className="flex items-center w-full justify-between">
        <button className="pl-4" onClick={props.menuOnClick}>
          <BiCategory size={30} />
        </button>
        <Image
          src="https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/static%2FAsset%201.png?alt=media&token=d0218ddf-07ef-4838-8d1d-9d38055e175f"
          width={72}
          height={72}
          className="p-4"
          alt="logo" />
      </div>
      <hr />
    </div>
  );
}
