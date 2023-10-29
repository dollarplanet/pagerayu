import {AddAdmin} from "@/app/(management)/owner/add_admin";
import {DeleteAdmin} from "@/app/(management)/owner/delete_admin";
import {GenerateTemplate} from "@/app/(management)/owner/generate_template";

export default async function OwnerContent(): Promise<JSX.Element> {
  return (
    <div className="h-full flex flex-col gap-4">
      <AddAdmin />
      <DeleteAdmin />
      <GenerateTemplate />
    </div>
  );
}
