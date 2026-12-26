import type { UploadSignature } from "../types/uploads";
import { ApiError, apiFetch } from "./client";

export async function getUploadSignature() {
  return apiFetch<UploadSignature>("/upload/sign", {
    method: "POST",
  });
}

export async function uploadFile(file: File): Promise<string> {
  const { apiKey, cloudName, folder, signature, timestamp } =
    await getUploadSignature();

  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", apiKey);
  formData.append("folder", folder);
  formData.append("signature", signature);
  formData.append("timestamp", timestamp.toString());

  const uploadError = `Não foi possível enviar a imagem "${file.name}". Tente novamente.`;

  let response: Response;
  try {
    response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      },
    );
  } catch {
    throw new ApiError(0, uploadError);
  }
  if (!response.ok) throw new ApiError(response.status, uploadError);

  const data = (await response.json()) as { secure_url: string };
  return data.secure_url;
}
