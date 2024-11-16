import sharp from "sharp";

export default async function sharpCompress(buffer: ArrayBuffer) {
  return await sharp(buffer)
    .jpeg({
      mozjpeg: true,
      quality: 50,
    })
    .flatten()
    .toBuffer();
}