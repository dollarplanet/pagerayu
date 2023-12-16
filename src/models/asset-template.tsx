import {ObjectBase} from "@/models/object-base";

export class AssetTemplate extends ObjectBase {
  constructor(
    public divider: string = "/templates/luxury_moment/divider.png",
    public decor_2: string = "/templates/luxury_moment/decor_2.png",
    public decor_1: string = "/templates/luxury_moment/decor_1.png",
    public framePengantin: string = "/templates/luxury_moment/frame_pengantin.png",
    public bg: string = "/templates/luxury_moment/bg.png",
  ) {
    super();
  }
}
