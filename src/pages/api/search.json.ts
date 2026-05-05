// src/pages/api/search.json.ts
import { getCollection } from "astro:content";

export async function GET() {
  // 1. Traemos la colección (cuando tengas Física o Lógica, las sumas aquí)
  const analisis = await getCollection("analisis-matematico");

  // 2. Unimos todo en un solo array maestro
  const todosLosApuntes = [...analisis];

  // 3. Mapeamos solo la información que necesita el buscador para ser súper rápido
  const searchData = todosLosApuntes.map((apunte) => ({
    titulo: apunte.data.title,
    descripcion: apunte.data.description,
    // Armamos la URL exacta para que el usuario pueda hacer clic y viajar al apunte
    url: `/analisis-matematico/${apunte.slug}`,
  }));

  // 4. Devolvemos un JSON nativo
  return new Response(JSON.stringify(searchData), {
    headers: {
      "Content-Type": "application/json",
    },
  });
}
