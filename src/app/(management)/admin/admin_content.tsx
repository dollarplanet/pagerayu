import {addSellerRole, deleteSellerRole} from "@/helpers/firebase_setting";
import {toastOptions} from "@/components/toast_options";
import SingleTextInputForm from "@/components/single_text_input_form/single_text_input_form";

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
    async function addSeller(data: EmailData): Promise<void> {
      const toastId = toast.loading("Menambah seller");
      try {
        const res = await addSellerRole(data);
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
      const toastId = toast.loading("Menghapus seller");
      try {
        const res = await deleteSellerRole(data);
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
