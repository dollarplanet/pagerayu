import {type FieldValues, type SubmitHandler, useForm} from "react-hook-form";
import {addSellerRole, deleteSellerRole} from "@/helpers/firebase_setting";
import {toastOptions} from "@/components/toast_options";
import SingleTextInputForm from "@/components/single_text_input_form";

export default async function AdminContent(): Promise<JSX.Element> {
  const {toast} = await import("react-toastify");

  const emailValidator = {
    empty: function(value: string) {
      if (value.length == 0) return "Email harus di isi";
    },
    notValid: function(value: string) {
      if (!value.match(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/)) return "Email tidak valid";
    },
  };

  type EmailData = {
    email: string;
  };

  function AddSellerForm(): JSX.Element {
    const {register, reset, handleSubmit, formState: {isSubmitting, errors}} = useForm();

    async function addSeller(data: EmailData): Promise<void> {
      const toastId = toast.loading("Menambah seller");
      try {
        const res = await addSellerRole(data);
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
        label='Tambah Seller'
        placeholder='Email'
        hint='Perubahan ini akan berdampak saat seller login kembali.'
        onSubmit={handleSubmit(addSeller as SubmitHandler<FieldValues>)}
        register={register("email", {validate: emailValidator})}
        isSubmitting={isSubmitting}
        buttonLabel='Tambah'
        errorMessage={errors?.email?.message}
      />
    );
  }

  function DeleteSellerForm(): JSX.Element {
    const {register, reset, handleSubmit, formState: {isSubmitting, errors}} = useForm();

    async function deleteSeller(data: EmailData): Promise<void> {
      const toastId = toast.loading("Menghapus seller");
      try {
        const res = await deleteSellerRole(data);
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
        label='Hapus Seller'
        placeholder='Email'
        hint='Perubahan ini akan berdampak saat seller login kembali.'
        onSubmit={handleSubmit(deleteSeller as SubmitHandler<FieldValues>)}
        register={register("email", {validate: emailValidator})}
        isSubmitting={isSubmitting}
        buttonLabel='Hapus'
        errorMessage={errors?.email?.message}
      />
    );
  }

  return (
    <div className='h-full flex flex-col gap-4'>
      <AddSellerForm />
      <DeleteSellerForm />
    </div>
  );
}
