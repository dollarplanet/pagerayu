import {ObjectBase} from "@/models/object_base";

export class Setting extends ObjectBase {
  constructor(
    public ladiesFirst: boolean = true,
  ) {
    super();
  }
}
