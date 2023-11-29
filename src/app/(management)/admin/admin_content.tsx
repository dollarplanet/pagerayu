import {toastOptions} from "@/components/toast_options";
import SingleTextInputForm from "@/components/single_text_input_form";
import {notEmpty, validEmail} from "@/helpers/validators";
import {ToastLoadingContent} from "@/components/toast_loading_content";
import {addSellerRole} from "@/functions/add_seller_role";
import {deleteSellerRole} from "@/functions/delete_seller_role";

export default async function AdminContent(): Promise<JSX.Element> {
  const {toast} = await import("react-toastify");

  const emailValidator = {
    empty: notEmpty,
    notValid: validEmail,
  };

  type EmailData = {
    email: string;
  };

  function AddSellerForm(): JSX.Element {
    async function addSeller(data: EmailData): Promise<void> {
      const toastId = toast.loading(<ToastLoadingContent message="Menambah seller" />, toastOptions);
      try {
        const res = await addSellerRole(data);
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
        label="Tambah Seller"
        placeholder="Email"
        hint="Perubahan ini akan berdampak saat seller login kembali."
        onSubmit={addSeller}
        buttonLabel="Tambah"
        dataLabel="email"
        validator={emailValidator}
      />
    );
  }

  function DeleteSellerForm(): JSX.Element {
    async function deleteSeller(data: EmailData): Promise<void> {
      const toastId = toast.loading(<ToastLoadingContent message="Menghapus seller" />, toastOptions);
      try {
        const res = await deleteSellerRole(data);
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
        label="Hapus Seller"
        placeholder="Email"
        hint="Perubahan ini akan berdampak saat seller login kembali."
        onSubmit={deleteSeller}
        buttonLabel="Hapus"
        dataLabel="email"
        validator={emailValidator}
      />
    );
  }

  return (
    <div className="h-full flex flex-col gap-4">
      <AddSellerForm />
      <DeleteSellerForm />
    </div>
  );
}
