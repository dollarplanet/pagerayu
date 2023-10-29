import {loadingToast, resolveToast} from "@/components/fluent_toast";
import {SingleField} from "@/components/single_field";
import {notEmpty, templateName} from "@/helpers/validators";
import {CommonError} from "@/models/common_model";
import {TemplatePublicData} from "@/models/public_data";
import {setTemplate} from "@/repositories/template_repo";
import {useToastController} from "@fluentui/react-components";
import {useForm} from "react-hook-form";

export function GenerateTemplate(): JSX.Element {
  const formHook = useForm();
  const {dispatchToast, updateToast} = useToastController();

  async function onSubmit(data: any): Promise<void> {
    const toastId = loadingToast(dispatchToast, "Membuat template");
      try {
        const result = await setTemplate(data.name, new TemplatePublicData().object());
        if (!result) throw new CommonError("Gagal membuat template");
        resolveToast(updateToast, toastId, "success", "Berhasil membuat template");
      } catch (err: any) {
        resolveToast(updateToast, toastId, "error", err?.message);
      }
  }

  return (
    <SingleField
      label="Buat Template"
      formHook={formHook}
      registerName="name"
      buttonLabel="Buat"
      formId="generateTemplateForm"
      onSubmit={onSubmit}
      validate={{
        empty: notEmpty,
        notValid: templateName,
      }} />
  );
}
