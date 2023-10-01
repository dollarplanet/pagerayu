import {addAdminRole, deleteAdminRole} from "@/helpers/firebase_setting";
import {toastOptions} from "@/components/toast_options";
import SingleTextInputForm from "@/components/single_text_input_form/single_text_input_form";
import {setTemplate} from "@/repositories/template_repo";
import {CommonError} from "@/models/common_model";
import {notEmpty, templateName, validEmail} from "@/helpers/validators";
import {TemplatePublicData} from "@/models/public_data";

type EmailData = {
  email: string;
};

export default async function OwnerContent(): Promise<JSX.Element> {
  const {toast} = await import("react-toastify");

  const emailValidator = {
    empty: notEmpty,
    notValid: validEmail,
  };

  const templateValidator = {
    empty: notEmpty,
    notValid: templateName,
  };

  function AddAdminForm(): JSX.Element {
    const addAdmin = async function(data: EmailData) {
      const toastId = toast.loading("Menambah admin");
      try {
        const res = await addAdminRole(data);
        toast.update(toastId, {
          ...toastOptions,
          render: res.data?.message,
          type: "success",
          isLoading: false,
        });
      } catch (err: any) {
        toast.update(toastId, {
          ...toastOptions,
          render: err?.message,
          type: "error",
          isLoading: false,
        });
      }
    };

    return (
      <SingleTextInputForm
        label="Tambah Admin"
        placeholder="Email"
        hint="Perubahan ini akan berdampak saat admin login kembali."
        onSubmit={addAdmin}
        buttonLabel="Tambah"
        dataLabel="email"
        validator={emailValidator}
      />
    );
  }

  function DeleteAdminForm(): JSX.Element {
    async function deleteAdmin(data: EmailData) {
      const toastId = toast.loading("Menghapus admin");
      try {
        const res = await deleteAdminRole(data);
        toast.update(toastId, {
          ...toastOptions,
          render: res.data?.message,
          type: "success",
          isLoading: false,
        });
      } catch (err: any) {
        toast.update(toastId, {
          ...toastOptions,
          render: err?.message,
          type: "error",
          isLoading: false,
        });
      }
    }

    return (
      <SingleTextInputForm
        label="Hapus Admin"
        placeholder="Email"
        hint="Perubahan ini akan berdampak saat admin login kembali."
        onSubmit={deleteAdmin}
        buttonLabel="Hapus"
        dataLabel="email"
        validator={emailValidator}
      />
    );
  }

  function GenerateTemplateForm(): JSX.Element {
    const createTemplate = async function(data: any) {
      const toastId = toast.loading("Membuat template");
      try {
        console.log(new TemplatePublicData());
        console.log(data);
        const result = await setTemplate(data.name, new TemplatePublicData().object());
        console.log(result);
        if (!result) throw new CommonError("Gagal membuat template");
        toast.update(toastId, {
          ...toastOptions,
          render: "Berhasil membuat template",
          type: "success",
          isLoading: false,
        });
      } catch (err: any) {
        toast.update(toastId, {
          ...toastOptions,
          render: err?.message,
          type: "error",
          isLoading: false,
        });
      }
    };

    return (
      <SingleTextInputForm
        label="Buat Template"
        placeholder="Nama template"
        hint="Jangan gunakan spasi. Gunakan lower case dengan underscore."
        onSubmit={createTemplate}
        buttonLabel="Buat"
        dataLabel="name"
        validator={templateValidator}
      />
    );
  }

  return (
    <div className="h-full flex flex-col gap-4">
      <AddAdminForm />
      <DeleteAdminForm />
      <GenerateTemplateForm />
    </div>
  );
}
