import {ObjectBase} from "@/models/object_base";

export class Setting extends ObjectBase {
  constructor(
    public urutan: string = "PRIAWANITA",
  ) {
    super();
  }
}
