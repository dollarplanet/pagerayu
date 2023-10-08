import {ObjectBase} from "@/models/object_base";

export class Bride extends ObjectBase {
  constructor(
    public ibu: string = "Nama Ibu",
    public panggilan: string = "Jane",
    public ayah: string = "Nama Ayah",
    public foto: string | undefined = "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2FtemplatePotraits%2Ffoto_pria.jpg?alt=media&token=13412c7f-de6e-45d4-89a9-6b46aa3ece59",
  ) {
    super();
  }
}
