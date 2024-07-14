import {greeting} from "@prisma/client";
import AvatarText from "../../../components/avatar-text";
import Button from "../../../components/button";
import deleteGreetingAction from "@/app/inv/actions/delete-greeting-action";
import {toast} from "react-hot-toast";

type Props = {
  data: greeting,
  themeUrl: string,
}

export default function(props: Props) {
  const onClick = async () => {
    const answer =  prompt("Masukan password untuk menghapus");
    if (!answer) return;

    const error = await deleteGreetingAction(props.data.id, answer, props.themeUrl);

    if (error) {
      toast.error(error);
    }
  };

  return (
    <label className="flex gap-2">
      <AvatarText>{props.data.writer[0]}</AvatarText>
      <div className="flex flex-col flex-1 items-stretch w-full">
        <input id={`greeting-${props.data.id}`} name="greeting-option" type="radio" className="hidden peer" />
        <div className="flex flex-col gap-1 items-start rounded peer-checked:rounded-b-none p-2 bg-gray-200">
          <p className="font-bold">{props.data.writer}</p>
          <p>{props.data.description}</p>
          {props.data.present && <p className="text-gray-600 text-xs">Akan menghadiri acara</p>}
        </div>
        <div className="bg-red-200 rounded-b hidden peer-checked:block px-4 py-2">
          <Button onClick={onClick} className="!bg-red-600 !max-h-6">Hapus</Button>
        </div>
      </div>
    </label>
  );
}