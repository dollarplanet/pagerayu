import {ObjectBase} from "@/models/object-base";

export class Setting extends ObjectBase {
  constructor(
    public ladiesFirst: boolean = true,
  ) {
    super();
  }
}
