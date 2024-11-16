import { toast } from "react-hot-toast";
import imageCompression from "browser-image-compression";

export default async function browserCompress(assignedFile: File, oversized: boolean) {
  const compression = toast.loading("Mengkompresi foto...");

  if (!oversized) return assignedFile;
  
  try {
    const compressed = await imageCompression(assignedFile, {
      maxSizeMB: 0.5,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      onProgress: (p) => toast.loading(`Mengkompresi foto... ${p}%`, { id: compression }),
    });
    
    return compressed;
  } catch (err: any) {
    return assignedFile;
  } finally {
    toast.dismiss(compression);
  }
}