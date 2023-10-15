import {ObjectBase} from "@/models/object_base";

export class Media extends ObjectBase {
  constructor(
    public youtube: string | undefined = "https://www.youtube.com/watch?v=XZgiNnGB8m4",
    public music: string | undefined = "https://www.youtube.com/watch?v=2nY2BoXNQoA",
    public fotoSampul: string | undefined = "/dummy/main.jpg",
    public galeri: string[] = [
      "/dummy/bride_1.jpg",
      "/dummy/bride_2.jpg",
      "/dummy/bride_3.jpg",
      "/dummy/bride_4.jpg",
      "/dummy/bride_5.jpg",
    ],
  ) {
    super();
  }
}
