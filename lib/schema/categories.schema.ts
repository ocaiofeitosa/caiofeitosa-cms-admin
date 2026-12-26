import { z } from "zod";

export const PostCategoriesSchema = z.object({
  title: z
    .string({ error: "O título é um campo obrigatório" })
    .trim()
    .min(2, { error: "O título precisa ter pelo menos 2 caracteres" })
    .max(255, { error: "O título deve conter no máximo 255 caracteres" }),
});
