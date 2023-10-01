import {FormType, FormsCommonData, ValueCommonData} from "@/models/common_model";
import {ObjectBase} from "@/models/object_base";

class KalimatForms extends ObjectBase {
  constructor(
    public kalimatPembuka: ValueCommonData<string> | undefined = {
      value: "Assalamualaikum Wr.Wb Dengan Memohon Rahmat Dan Ridho Allah SWT Yang Telah Menciptakan Makhluk-Nya Secara Berpasang-Pasangan, Kami Bermaksud Menyelenggarakan Pernikahan Kami.",
      type: "TEXTAREA",
      title: "Kalimat Pembuka",
    },
    public judulAkad: ValueCommonData<string> | undefined = {
      title: "Judul Akad",
      type: "TEXT",
      value: "Ngunduh Mantu",
    },
    public kalimatHadiah: ValueCommonData<string> | undefined = {
      type: "TEXTAREA",
      title: "Kalimat Hadiah",
      value: "Doa restu anda merupakan karunia yang sangat berarti bagi kami dan jika memberi adalah ungkapan tanda terimakasih anda, anda dapat memberi kado secara cashless.",
    },
    public peringatanUcapan: ValueCommonData<string> | undefined = {
      value: "Kartu ucapan ini dapat dilihat oleh semua orang. Harap menjaga privasi dan tidak menulis informasi sensitif.",
      type: "TEXT",
      title: "Peringatan Kartu Ucapan",
    },
    public kalimatPenutup: ValueCommonData<string> | undefined = {
      type: "TEXTAREA",
      value: "Atas kehadiran dan doa restunya, kami ucapkan terimakasih.",
      title: "Kalimat Penutup",
    },
    public judulResepsi: ValueCommonData<string> | undefined = {
      title: "Resepsi Pernikahan",
      value: "Resepsi Pernikahan",
      type: "TEXT",
    },
    public judulStory: ValueCommonData<string> | undefined = {
      type: "TEXT",
      title: "Judul Story",
      value: "Perjalanan",
    },
    public judulAtas: ValueCommonData<string> | undefined = {
      type: "TEXT",
      value: "We invite you to celebrate our wedding",
      title: "Judul Atas",
    },
    public quote: ValueCommonData<string> | undefined = {
      type: "TEXTAREA",
      value: "\"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.\"  - QS. Ar Rum : 21 -",
      title: "Quote",
    },
    public judulKartu: ValueCommonData<string> | undefined = {
      value: "Kartu Ucapan",
      title: "Judul Kartu Ucapan",
      type: "TEXT",
    },
    public judulAmplop: ValueCommonData<string> | undefined = {
      type: "TEXT",
      title: "Judul Amplop",
      value: "UNDANGAN PERNIKAHAN",
    },
    public judulHadiah: ValueCommonData<string> | undefined = {
      type: "TEXT",
      title: "Judul Hadiah",
      value: "Wedding Gift",
    },
  ) {
    super();
  }
}

export class Kalimat extends ObjectBase implements FormsCommonData<KalimatForms> {
  constructor(
    public title: string = "Informasi",
    public type: FormType = "GROUP",
    public forms: KalimatForms = new KalimatForms().object(),
  ) {
    super();
  }
}
