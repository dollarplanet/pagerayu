import {loadingToast, resolveToast} from "@/components/fluent_toast";
import {SingleField} from "@/components/single_field";
import {addAdminRole} from "@/helpers/firebase_setting";
import {notEmpty, validEmail} from "@/helpers/validators";
import {useToastController} from "@fluentui/react-components";
import {useForm} from "react-hook-form";

export function AddAdmin(): JSX.Element {
  const formHook = useForm();
  const {dispatchToast, updateToast} = useToastController();

  async function onSubmit(data: any): Promise<void> {
    const toastId = loadingToast(dispatchToast);
    try {
      const res = await addAdminRole(data);
      formHook.setValue("email", "");
      resolveToast(updateToast, toastId, "success", res.data.message);
    } catch (err: any) {
      resolveToast(updateToast, toastId, "error", err?.message);
    }
  }

  return (
    <SingleField
      label="Tambah Admin"
      formHook={formHook}
      registerName="email"
      buttonLabel="Tambah"
      formId="addAdminForm"
      hint="Perubahan ini akan berdampak sekitar sejam kemudian"
      onSubmit={onSubmit}
      validate={{
        empty: notEmpty,
        notValid: validEmail,
      }} />
  );
}
