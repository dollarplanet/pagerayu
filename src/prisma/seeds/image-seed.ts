import { copyFile, mkdir } from "fs/promises";
import path from "path";

export async function imageSeed() {
  const sampleDir = `${process.env.PHOTO_PATH}/sample`;
  const assetsDir = path.join(process.cwd(), "/src/prisma/seeds/images");

  // create folder sample
  try {
    await mkdir(`${process.env.PHOTO_PATH}/sample`);
  } catch {
    // do nothing
  }

  // create folder logo
  try {
    await mkdir(`${process.env.PHOTO_PATH}/logo`);
  } catch {
    // do nothing
  }

  // copy photos
  await copyFile(assetsDir + "/man.jpg", sampleDir + "/man.jpg");
  await copyFile(assetsDir + "/woman.jpg", sampleDir + "/woman.jpg");
  await copyFile(assetsDir + "/gallery1.jpg", sampleDir + "/gallery1.jpg");
  await copyFile(assetsDir + "/gallery2.jpg", sampleDir + "/gallery2.jpg");
  await copyFile(assetsDir + "/gallery3.jpg", sampleDir + "/gallery3.jpg");
  await copyFile(assetsDir + "/story1.jpg", sampleDir + "/story1.jpg");
  await copyFile(assetsDir + "/story2.jpg", sampleDir + "/story2.jpg");
  await copyFile(assetsDir + "/story3.jpg", sampleDir + "/story3.jpg");
}