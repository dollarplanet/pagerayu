import {ObjectBase} from "@/models/object_base";

export class GalleryPhoto extends ObjectBase {
  constructor(
    public source: string,
    public path: string,
  ) {
    super();
  }
}

export class Media extends ObjectBase {
  constructor(
    public youtube: string | undefined = "https://www.youtube.com/watch?v=XZgiNnGB8m4",
    public music: string | undefined = "https://www.youtube.com/watch?v=2nY2BoXNQoA",
    public fotoSampul: string | undefined = "/dummy/main.jpg",
    public galeri: GalleryPhoto[] = [],
  ) {
    super();
  }
}
