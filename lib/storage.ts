import imageCompression from "browser-image-compression";

import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import { storage } from "@/lib/firebase";


export async function uploadImg(file: File, folder: string, maxWidth = 800) {
  if (!file.type.startsWith("image/")) {
    throw new Error("El archivo seleccionado debe ser una imagen");
  }
  const compressedFile = await imageCompression(file, {
    maxSizeMB: 0.3,
    maxWidthOrHeight: maxWidth,
    fileType: "image/webp",
    useWebWorker: true,
  });

  const fileName = `${crypto.randomUUID()}.webp`;
  const storageRef = ref(storage, `${folder}/${fileName}`);

  await uploadBytes(storageRef, compressedFile, {
    contentType: "image/webp",
  });

  return getDownloadURL(storageRef);
}

export async function deleteImageByUrl(imageUrl: string): Promise<void> {
  const storageRef = ref(storage, imageUrl);
  await deleteObject(storageRef);
}
