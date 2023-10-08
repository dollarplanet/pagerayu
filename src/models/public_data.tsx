import {AssetTemplate} from "@/models/asset_template";
import {Timestamp} from "firebase/firestore";
import {Media} from "@/models/media";
import {Gifts} from "@/models/gifts";
import {Informasi} from "@/models/informasi";
import {Kalimat} from "@/models/kalimat";
import {KisahList} from "@/models/kisah";
import {Bride} from "@/models/bride";
import {Setting} from "@/models/setting";
import {ObjectBase} from "@/models/object_base";

export class TemplatePublicData extends ObjectBase {
  constructor(
    public assetTemplate: AssetTemplate = new AssetTemplate().object(),
    public foto: Media = new Media().object(),
    public gifts: Gifts = new Gifts().object(),
    public informasi: Informasi = new Informasi().object(),
    public kalimat: Kalimat = new Kalimat().object(),
    public kisah: KisahList = new KisahList().object(),
    public pria: Bride = new Bride().object(),
    public setting: Setting = new Setting().object(),
    public wanita: Bride = new Bride().object(),
  ) {
    super();
  }
}

type PublicAdditionalData = {
  level: number,
  expiredDate: Timestamp,
  theme: string,
  seller: string,
  namaPria: string,
  namaWanita: string,
};

export type PublicData = PublicAdditionalData & TemplatePublicData;
