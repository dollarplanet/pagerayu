import {FieldValues, SubmitHandler, useForm} from "react-hook-form";
import {addAdminRole, deleteAdminRole} from "@/helpers/firebase_setting";
import {toastOptions} from "@/components/toast_options";
import SingleTextInputForm from "@/components/single_text_input_form";
import {setTemplate} from "@/repositories/template_repo";
import {CommonError} from "@/models/common_model";

type EmailData = {
  email: string;
};

export default async function OwnerContent(): Promise<JSX.Element> {
  const {toast} = await import("react-toastify");

  const emailValidator = {
    empty: function(value: string) {
      if (value.length == 0) return "Email harus di isi";
    },
    notValid: function(value: string) {
      if (!value.match(/^\w+([.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/)) return "Email tidak valid";
    },
  };

  const templateValidator = {
    empty: function(value: string) {
      if (value.length == 0) return "Nama template harus di isi";
    },
    notValid: function(value: string) {
      if (!value.match(/\s/g)) return "Nama tidak valid";
    },
  };

  function AddAdminForm(): JSX.Element {
    const {register, reset, handleSubmit, formState: {isSubmitting, errors}} = useForm();

    const addAdmin = async function(data: EmailData) {
      const toastId = toast.loading("Menambah admin");
      try {
        const res = await addAdminRole(data);
        reset();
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
        onSubmit={handleSubmit(addAdmin as SubmitHandler<FieldValues>)}
        register={register("email", {validate: emailValidator})}
        isSubmitting={isSubmitting}
        buttonLabel="Tambah"
        errorMessage={errors?.email?.message}
      />
    );
  }

  function DeleteAdminForm(): JSX.Element {
    const {register, reset, handleSubmit, formState: {isSubmitting, errors}} = useForm();

    async function deleteAdmin(data: EmailData) {
      const toastId = toast.loading("Menghapus admin");
      try {
        const res = await deleteAdminRole(data);
        reset();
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
        onSubmit={handleSubmit(deleteAdmin as SubmitHandler<FieldValues>)}
        register={register("email", {validate: emailValidator})}
        isSubmitting={isSubmitting}
        buttonLabel="Hapus"
        errorMessage={errors?.email?.message}
      />
    );
  }

  function GenerateTemplateForm(): JSX.Element {
    const {register, reset, handleSubmit, formState: {isSubmitting, errors}} = useForm();

    const createTemplate = async function(data: any) {
      const toastId = toast.loading("Membuat template");
      try {
        const result = await setTemplate(data.name, {});
        if (!result) throw new CommonError("Gagal membuat template");
        reset();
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
        onSubmit={handleSubmit(createTemplate)}
        register={register("name", {validate: templateValidator})}
        isSubmitting={isSubmitting}
        buttonLabel="Buat"
        errorMessage={errors?.name?.message}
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
