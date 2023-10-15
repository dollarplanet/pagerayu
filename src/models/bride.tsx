import {ObjectBase} from "@/models/object_base";

export class Bride extends ObjectBase {
  constructor(
    public ibu: string = "Nama Ibu",
    public panggilan: string = "Jane",
    public ayah: string = "Nama Ayah",
    public foto: string | undefined = "/dummy/man.jpg",
  ) {
    super();
  }
}
