import { getStore } from "@netlify/blobs";

const DOCS = /^(hub|cont|meet|cli|vb|log-\d{4}-\d{2})$/;

const sha = async (text) => {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
};
const sameText = (a, b) => {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

export default async (req) => {
  const store = getStore({ name: "mi-hub", consistency: "strong" });
  const key = req.headers.get("x-hub-key") || "";
  if (key.length < 6) return Response.json({ error: "Contraseña requerida" }, { status: 401 });

  // La primera contraseña que se escribe queda guardada como la contraseña del hub.
  let auth = await store.get("_auth", { type: "json" });
  if (!auth) {
    const salt = crypto.randomUUID();
    auth = { salt, hash: await sha(salt + key) };
    await store.setJSON("_auth", auth);
  }
  if (!sameText(await sha(auth.salt + key), auth.hash)) {
    return Response.json({ error: "Contraseña incorrecta" }, { status: 401 });
  }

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
    await store.setJSON(doc, await req.json());
    return Response.json({ ok: true });
  }
  return Response.json({ error: "Método no permitido" }, { status: 405 });
};

export const config = { path: "/api/data" };
