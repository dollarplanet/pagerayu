import {useForm, } from "react-hook-form";
import {valibotResolver} from '@hookform/resolvers/valibot';
import Button from "../../../components/button";
import {BiCheckCircle, BiCircle} from "react-icons/bi";
import addGreetingAction from "@/app/inv/actions/add-greeting-action";
import {toast} from "react-hot-toast";
import {addGreetingFormSchema} from "@/schemas/add-greeting-schema";

type Props = {
  url: string,
  themeUrl: string,
}

export default function(props: Props) {
  const {register, handleSubmit, formState: {errors}, reset} = useForm({
    resolver: valibotResolver(addGreetingFormSchema),
  });

  const onSubmit = async (data: any) => {
    const error = await addGreetingAction({
      url: props.url,
      themeUrl: props.themeUrl,
      ...data,
    });

    if (error) {
      toast.error(error);
    } else {
      reset();
    }
  };

  return (
    <form className="w-full flex flex-col items-stretch gap-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col items-stretch text-left">
        <label htmlFor="writer">Nama</label>
        <input {...register("writer")} placeholder="Nama anda" className="rounded px-2 bg-gray-200 text-black font-albert max-w-[20rem]" id="writer" />
        {errors.writer?.message && <p>{errors.writer?.message as string}</p>}
      </div>

      <div className="flex flex-col items-stretch text-left">
        <label htmlFor="description">Keterangan</label>
        <textarea {...register("description")} placeholder="Tulis keterangan" className="rounded px-2 bg-gray-200 text-black font-albert" id="description" />
        {errors.description?.message && <p>{errors.description?.message as string}</p>}
      </div>

      <div className="flex flex-col items-stretch text-left">
        <input type="checkbox" className="peer hidden" {...register("present")} id="present" />
        <label htmlFor="present" className="flex gap-2 border border-gray-400 peer-checked:border-green-600 items-center rounded py-2 px-4 bg-gray-200 text-black font-albert peer-checked:bg-green-200 peer-checked:peer-[&_.check]:block peer-checked:peer-[&_.uncheck]:hidden">
          <BiCheckCircle className="check peer hidden text-green-600" />
          <BiCircle className="uncheck peer block text-gray-600" />
          <p>Saya akan menghadiri acara</p>
        </label>
        {errors.present?.message && <p>{errors.present?.message as string}</p>}
      </div>

      <Button type="submit" className="self-start">Kirim</Button>
    </form>
  );
}