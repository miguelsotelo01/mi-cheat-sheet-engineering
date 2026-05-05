import { z, defineCollection } from "astro:content";

// Definimos qué datos son obligatorios en el Frontmatter de tus MDX
const materiaSchema = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

// Le decimos a Astro qué carpetas existen dentro de src/content/
export const collections = {
  "analisis-matematico": materiaSchema,
  fisica: materiaSchema,
  logica: materiaSchema,
};
