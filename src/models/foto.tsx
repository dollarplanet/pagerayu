import {FormType, FormsCommonData, ValueCommonData} from "@/models/common_model";
import {ObjectBase} from "@/models/object_base";

class FotoForms extends ObjectBase {
  constructor(
      public youtube: ValueCommonData<string> | undefined = {
          title: "Link Youtube",
          type: "TEXT",
          value: "https://www.youtube.com/watch?v=XZgiNnGB8m4",
      },
      public music: ValueCommonData<string> | undefined = {
          value: "https://www.youtube.com/watch?v=2nY2BoXNQoA",
          title: "Musik",
          type: "TEXT",
      },
      public fotoSampul: ValueCommonData<string> | undefined = {
          value: "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fmain.png?alt=media&token=86c2b522-f468-48c6-a38f-e27056d05192",
          type: "SINGLEIMAGE",
          title: "Foto Sampul",
      },
      public galeri: ValueCommonData<string[]> | undefined = {
          type: "MULTIIMAGE",
          title: "Galeri",
          value: [
              "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fcouple-443600_1280.jpg?alt=media&token=280fd695-687d-4256-95d3-e55df7724c94",
              "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fman-2425121_1280.jpg?alt=media&token=1f6bf8e9-2d0e-4064-a7be-e8528563c46f",
              "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fwoman-1509956_1280.jpg?alt=media&token=bebb282b-f483-4547-b565-5a0921215e78",
              "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fbride-8161464_1280.jpg?alt=media&token=b251742d-622c-4d5b-b3ca-da351ec78b3a",
              "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Fbride-1255520_1280.jpg?alt=media&token=387d7b70-f806-4b8c-b79f-f2d6ad5b5d9c",
          ],
      },
  ) {
    super();
  }
}

export class Foto extends ObjectBase implements FormsCommonData<FotoForms> {
  constructor(
    public forms: FotoForms = new FotoForms().object(),
    public title: string = "Media",
    public type: FormType = "GROUP",
  ) {
    super();
  }
}
