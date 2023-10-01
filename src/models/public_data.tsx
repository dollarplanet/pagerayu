import {AssetTemplate} from "@/models/asset_template";
import {Timestamp} from "firebase/firestore";
import {Foto} from "@/models/foto";
import {Gifts} from "@/models/gifts";
import {Informasi} from "@/models/informasi";
import {Kalimat} from "@/models/kalimat";
import {Kisah} from "@/models/kisah";
import {Bride} from "@/models/bride";
import {Setting} from "@/models/setting";

export type PublicData = {
  assetTemplate: AssetTemplate,
  expiredDate: Timestamp,
  foto: Foto,
  gifts: Gifts,
  informasi: Informasi,
  kalimat: Kalimat,
  kisah: Kisah,
  pria: Bride,
  seller: string,
  setting: Setting,
  theme: string,
  wanita: Bride,
  namaPria: string,
  namaWanita: string,
};
