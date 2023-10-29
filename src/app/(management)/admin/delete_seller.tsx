import {loadingToast, resolveToast} from "@/components/fluent_toast";
import {SingleField} from "@/components/single_field";
import {deleteSellerRole} from "@/helpers/firebase_setting";
import {notEmpty, validEmail} from "@/helpers/validators";
import {useToastController} from "@fluentui/react-components";
import {useForm} from "react-hook-form";

export function DeleteSeller(): JSX.Element {
  const formHook = useForm();
  const {dispatchToast, updateToast} = useToastController();

  async function onSubmit(data: any): Promise<void> {
    const toastId = loadingToast(dispatchToast);
    try {
      const res = await deleteSellerRole(data);
      formHook.setValue("email", "");
      resolveToast(updateToast, toastId, "success", res.data.message);
    } catch (err: any) {
      resolveToast(updateToast, toastId, "error", err?.message);
    }
  }

  return (
    <SingleField
      label="Hapus Seller"
      formHook={formHook}
      registerName="email"
      buttonLabel="Hapus"
      formId="deleteSellerForm"
      hint="Perubahan ini akan berdampak sekitar sejam kemudian"
      onSubmit={onSubmit}
      validate={{
        empty: notEmpty,
        notValid: validEmail,
      }} />
  );
}
