import {AssetTemplate} from "@/models/asset_template";
import {Timestamp} from "firebase/firestore";
import {Foto} from "@/models/foto";
import {Gifts} from "@/models/gifts";
import {Informasi} from "@/models/informasi";
import {Kalimat} from "@/models/kalimat";
import {Kisah} from "@/models/kisah";
import {Bride} from "@/models/bride";
import {Setting} from "@/models/setting";
import {ObjectBase} from "@/models/object_base";

export class TemplatePublicData extends ObjectBase {
  constructor(
    public assetTemplate: AssetTemplate = new AssetTemplate().object(),
    public foto: Foto = new Foto().object(),
    public gifts: Gifts = new Gifts().object(),
    public informasi: Informasi = new Informasi().object(),
    public kalimat: Kalimat = new Kalimat().object(),
    public kisah: Kisah = new Kisah().object(),
    public pria: Bride = new Bride().object(),
    public setting: Setting = new Setting().object(),
    public wanita: Bride = new Bride().object(),
  ) {
    super();
  }
}

type PublicAdditionalData = {
  expiredDate: Timestamp,
  seller: string,
  setting: Setting,
  theme: string,
  namaPria: string,
  namaWanita: string,
};

export type PublicData = PublicAdditionalData & TemplatePublicData;
