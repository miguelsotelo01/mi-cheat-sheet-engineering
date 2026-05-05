// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";

// Importamos los plugins matemáticos que acabamos de instalar
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    mdx({
      // Le pasamos los plugins a la configuración de MDX
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  ],
});
