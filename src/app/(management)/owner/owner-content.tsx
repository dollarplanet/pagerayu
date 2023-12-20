import {toastOptions} from "@/components/toast-options";
import SingleTextInputForm from "@/components/single-text-input-form";
import {setTemplate} from "@/repositories/client/template-repo";
import {notEmpty, templateName, validEmail} from "@/helpers/validators";
import {TemplatePublicData} from "@/models/public-data";
import {ToastLoadingContent} from "@/components/toast-loading-content";
import {addAdminRole} from "@/functions/add-admin-role";
import {deleteAdminRole} from "@/functions/delete-admin-role";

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
      const toastId = toast.loading(<ToastLoadingContent message="Menambah admin" />, toastOptions);
      try {
        const res = await addAdminRole(data);
        toast.update(toastId, {
          ...toastOptions,
          render: res.data?.message,
          type: "success",
        });
      } catch (err: any) {
        toast.update(toastId, {
          ...toastOptions,
          render: err?.message,
          type: "error",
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
      const toastId = toast.loading(<ToastLoadingContent message="Menghapus admin" />, toastOptions);
      try {
        const res = await deleteAdminRole(data);
        toast.update(toastId, {
          ...toastOptions,
          render: res.data?.message,
          type: "success",
        });
      } catch (err: any) {
        toast.update(toastId, {
          ...toastOptions,
          render: err?.message,
          type: "error",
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
      const toastId = toast.loading(<ToastLoadingContent message="Membuat template" />, toastOptions);
      try {
        await setTemplate(data.name, new TemplatePublicData().toFirestoreObject());
        toast.update(toastId, {
          ...toastOptions,
          render: "Berhasil membuat template",
          type: "success",
        });
      } catch (err: any) {
        toast.update(toastId, {
          ...toastOptions,
          render: err?.message,
          type: "error",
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
