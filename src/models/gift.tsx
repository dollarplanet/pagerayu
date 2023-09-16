import {FormModel} from "@/models/form_model";

type Payment = {
  logo: string,
  name: string,
};

export type Gift = {
  atasNama: FormModel<string>,
  nomor: FormModel<string>,
  pembayaran: FormModel<Payment>,
};
