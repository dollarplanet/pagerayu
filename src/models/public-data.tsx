import {AssetTemplate} from "@/models/asset-template";
import {Media} from "@/models/media";
import {Gifts} from "@/models/gifts";
import {Informasi, _Informasi} from "@/models/informasi";
import {Kalimat} from "@/models/kalimat";
import {KisahList} from "@/models/kisah";
import {Bride} from "@/models/bride";
import {Setting} from "@/models/setting";
import {ObjectBase} from "@/models/object-base";

type _TemplatePublicData = {
  assetTemplate: AssetTemplate,
  foto: Media,
  gifts: Gifts,
  informasi: _Informasi,
  kalimat: Kalimat,
  kisah: KisahList,
  pria: Bride,
  setting: Setting,
  wanita: Bride,
};

export class TemplatePublicData extends ObjectBase {
  constructor(
    public assetTemplate: AssetTemplate = new AssetTemplate().object(),
    public foto: Media = new Media().object(),
    public gifts: Gifts = new Gifts().object(),
    public informasi: Informasi = new Informasi(),
    public kalimat: Kalimat = new Kalimat().object(),
    public kisah: KisahList = new KisahList().object(),
    public pria: Bride = new Bride().object(),
    public setting: Setting = new Setting().object(),
    public wanita: Bride = new Bride().object(),
  ) {
    super();
  }

  toFirestoreObject(): _TemplatePublicData {
    return {
      assetTemplate: this.assetTemplate,
      foto: this.foto,
      gifts: this.gifts,
      informasi: this.informasi.toFirestoreObject(),
      kalimat: this.kalimat,
      kisah: this.kisah,
      pria: this.pria,
      setting: this.setting,
      wanita: this.wanita,
    };
  }

  static fromFirestore(data: any): TemplatePublicData {
    return new TemplatePublicData(
      data.assetTemplate,
      data.foto,
      data.gifts,
      Informasi.fromFirestore(data.informasi),
      data.kalimat,
      data.kisah,
      data.pria,
      data.setting,
      data.wanita,
    );
  }
}

export type PublicAdditionalData = {
  level: number,
  theme: string,
  seller: string,
  namaPria: string,
  namaWanita: string,
  onTrash: boolean,
  status: number,
};

export class PublicData {
  constructor(
    public level: number,
    public theme: string,
    public seller: string,
    public namaPria: string,
    public namaWanita: string,
    public onTrash: boolean,
    public status: number,
    public assetTemplate: AssetTemplate,
    public foto: Media,
    public gifts: Gifts,
    public informasi: Informasi,
    public kalimat: Kalimat,
    public kisah: KisahList,
    public pria: Bride,
    public setting: Setting,
    public wanita: Bride,
  ) { }

  static fromFirestore(data: any): PublicData {
    return new PublicData(
      data.level,
      data.theme,
      data.seller,
      data.namaPria,
      data.namaWanita,
      data.onTrash,
      data.status,
      data.assetTemplate,
      data.foto,
      data.gifts,
      Informasi.fromFirestore(data.informasi),
      data.kalimat,
      data.kisah,
      data.pria,
      data.setting,
      data.wanita,
    );
  }
}
