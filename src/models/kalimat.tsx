import {ObjectBase} from "@/models/object_base";

export class Kalimat extends ObjectBase {
  constructor(
    public kalimatPembuka: string = "Assalamualaikum Wr.Wb Dengan Memohon Rahmat Dan Ridho Allah SWT Yang Telah Menciptakan Makhluk-Nya Secara Berpasang-Pasangan, Kami Bermaksud Menyelenggarakan Pernikahan Kami.",
    public judulAkad: string = "Ngunduh Mantu",
    public kalimatHadiah: string = "Doa restu anda merupakan karunia yang sangat berarti bagi kami dan jika memberi adalah ungkapan tanda terimakasih anda, anda dapat memberi kado secara cashless.",
    public peringatanUcapan: string = "Kartu ucapan ini dapat dilihat oleh semua orang. Harap menjaga privasi dan tidak menulis informasi sensitif.",
    public kalimatPenutup: string = "Atas kehadiran dan doa restunya, kami ucapkan terimakasih.",
    public judulResepsi: string = "Resepsi Pernikahan",
    public judulStory: string = "Perjalanan",
    public judulAtas: string = "We invite you to celebrate our wedding",
    public quote: string = "\"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.\"  - QS. Ar Rum : 21 -",
    public judulKartu: string = "Kartu Ucapan",
    public judulAmplop: string = "UNDANGAN PERNIKAHAN",
    public judulHadiah: string = "Wedding Gift",
  ) {
    super();
  }
}
