import {ObjectBase} from "@/models/object_base";

export class AssetTemplate extends ObjectBase {
  constructor(
    public divider: string | undefined = "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2Fluxury_moment%2Fdivider.png?alt=media&token=4be7a166-4e84-4c58-8e33-3c329dff5757",
    public decor_2: string | undefined = "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2Fluxury_moment%2Fdecor_2.png?alt=media&token=c41aba60-af42-4dc0-a132-28263262c31f",
    public decor_1: string | undefined = "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2Fluxury_moment%2Fdecor_1.png?alt=media&token=9d1456d8-eea7-428a-8236-fc8b2d142821",
    public framePengantin: string | undefined = "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2Fluxury_moment%2Fframe_pengantin.png?alt=media&token=f3b241bc-171c-413f-a1f7-1b56e6829584",
    public bg: string | undefined = "https://firebasestorage.googleapis.com/v0/b/pagerayu-ef573.appspot.com/o/templates%2Fluxury_moment%2Fbg.png?alt=media&token=39a678e6-2913-4c44-9e07-1fb427c3e9cf",
  ) {
    super();
  }
}
