import { z } from "zod";

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const ImageFileSchema = z
  .file({ error: "Esse campo é obrigatório" })
  .mime(ACCEPTED_IMAGE_TYPES, {
    error: "Apenas arquivos do tipo JPEG, PNG e WEBP são suportados",
  })
  .max(MAX_IMAGE_SIZE_BYTES, { error: "O tamanho máximo do arquivo é de 5MB" });

export const RegisterSchema = z.object({
  name: z
    .string({ error: "Nome é um campo obrigatório" })
    .trim()
    .min(3, { error: "O nome deve conter pelo menos 3 caracteres" })
    .max(50, { error: "O nome deve conter no máximo 50 caracteres" }),
  email: z
    .string({ error: "O e-mail é um campo obrigatório" })
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "E-mail inválido" })),
  password: z
    .string()
    .min(8, { error: "A senha deve conter pelo menos 8 caracteres" })
    .max(72, { error: "A senha deve conter no máximo 72 caracteres" }),
});

export const ProjectFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, {
      error: "Por favor, insira um título que contenha pelo menos 2 caracteres",
    })
    .max(255, { error: "O título deve conter no máximo 255 caracteres" }),
  description: z
    .string()
    .trim()
    .min(50, { error: "A descrição deve conter pelo menos 50 caracteres" }),
  categoryId: z
    .string({ error: "O campo de categoria é obrigatório" })
    .trim()
    .min(1, { error: "Selecione uma categoria" }),
  platform: z.string().min(1, { error: "O campo de plataforma é obrigatório" }),
  tools: z
    .string()
    .trim()
    .array()
    .min(1, { error: "Insira pelo menos uma ferramenta" }),
  thumbnail: ImageFileSchema,
  images: ImageFileSchema.array()
    .min(1, { error: "Envie pelo menos uma imagem adicional" })
    .max(5, {
      error: "Por favor, envie no máximo 5 imagens",
    }),
  published: z.boolean(),
});

export type ProjectFormValues = z.infer<typeof ProjectFormSchema>;
