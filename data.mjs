// Guarda y lee los datos del hub en Netlify Blobs.
// Protegido con la contraseña que configuras en Netlify como variable HUB_PASSWORD.
import { getStore } from "@netlify/blobs";

const DOCS = /^(hub|cont|meet|cli|vb|log-\d{4}-\d{2})$/;

const sameText = (a, b) => {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

export default async (req) => {
  const password = globalThis.Netlify?.env?.get("HUB_PASSWORD") || process.env.HUB_PASSWORD;
  if (!password) return Response.json({ error: "Falta la variable HUB_PASSWORD" }, { status: 500 });
  if (!sameText(req.headers.get("x-hub-key") || "", password)) {
    return Response.json({ error: "Contraseña incorrecta" }, { status: 401 });
  }

  const store = getStore({ name: "mi-hub", consistency: "strong" });
  const doc = new URL(req.url).searchParams.get("doc");

  if (!doc && req.method === "GET") return Response.json({ ok: true });
  if (!doc || !DOCS.test(doc)) return Response.json({ error: "Documento no válido" }, { status: 400 });

  if (req.method === "GET") {
    const value = await store.get(doc, { type: "json" });
    return value == null
      ? Response.json({ error: "Sin datos" }, { status: 404 })
      : Response.json(value, { headers: { "cache-control": "no-store" } });
  }

  if (req.method === "PUT") {
    const value = await req.json();
    await store.setJSON(doc, value);
    return Response.json({ ok: true });
  }

  return Response.json({ error: "Método no permitido" }, { status: 405 });
};

export const config = { path: "/api/data" };
