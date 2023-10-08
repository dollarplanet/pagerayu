import {BiCategory} from "react-icons/bi";

type Props = {
  menuOnClick: () => void,
}

export default function HeaderBar(props: Props) {
  return (
    <div className="w-screen md:hidden shadow-lg shadow-black/10 bg-white">
      <div className="flex w-full">
        <button className="p-4" onClick={props.menuOnClick}>
          <BiCategory size={24}/>
        </button>
      </div>
      <hr />
    </div>
  );
}
