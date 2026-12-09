import imageCompression from "browser-image-compression";

export async function uploadImg(file: File, folder: string, maxWidth = 800) {
  if (!file.type.startsWith("image/")) {
    throw new Error("El archivo seleccionado debe ser una imagen");
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error(
      "Faltan las variables NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME o NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET"
    );
  }

  const compressedFile = await imageCompression(file, {
    maxSizeMB: 0.3,
    maxWidthOrHeight: maxWidth,
    fileType: "image/webp",
    useWebWorker: true,
  });

  const formData = new FormData();
  formData.append("file", compressedFile, `${crypto.randomUUID()}.webp`);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", folder);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = (await response.json().catch(() => null)) as {
      error?: { message?: string };
    } | null;
    throw new Error(
      errorData?.error?.message ?? "No se pudo subir la imagen a Cloudinary"
    );
  }

  const data = (await response.json()) as { secure_url?: string };
  if (!data.secure_url) {
    throw new Error("Cloudinary no devolvió la URL de la imagen");
  }

  return data.secure_url;
}

export async function deleteImageByUrl(_imageUrl: string): Promise<void> {
  // Con presets unsigned en cliente no se borra desde el navegador sin exponer el API secret.
  void _imageUrl;
}
