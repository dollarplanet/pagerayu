import {AddSeller} from "@/app/(management)/admin/add_seller";
import {DeleteSeller} from "@/app/(management)/admin/delete_seller";

export default async function AdminContent(): Promise<JSX.Element> {
  return (
    <div className="h-full flex flex-col gap-4">
      <AddSeller />
      <DeleteSeller />
    </div>
  );
}
