import type { UploadSignature } from "../types/uploads";
import { apiFetch } from "./client";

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

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );
  const data = (await response.json()) as {
    secure_url: string;
    error?: {
      message: "Falha no upload";
    };
  };
  console.log(data);
  if (!response.ok) throw new Error(data.error?.message);
  return data.secure_url;
}
