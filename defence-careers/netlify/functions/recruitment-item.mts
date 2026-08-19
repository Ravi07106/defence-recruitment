import type { Context, Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

export default async (req: Request, context: Context) => {
  const key = req.headers.get("x-admin-key");
  if (key !== Netlify.env.get("ADMIN_KEY")) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  }

  const store = getStore("defence-careers");
  const id = context.params.id;

  let data = await store.get("recruitments", { type: "json" });
  if (!data) data = [];

  if (req.method === "PUT") {
    const body = await req.json();
    const idx = data.findIndex((r: any) => r.id === id);
    if (idx === -1) {
      return new Response(JSON.stringify({ error: "Not found" }), {
        status: 404,
        headers: { "content-type": "application/json" },
      });
    }
    data[idx] = { ...data[idx], ...body, id };
    await store.setJSON("recruitments", data);
    return new Response(JSON.stringify(data[idx]), {
      headers: { "content-type": "application/json" },
    });
  }

  if (req.method === "DELETE") {
    const newData = data.filter((r: any) => r.id !== id);
    await store.setJSON("recruitments", newData);
    return new Response(JSON.stringify({ deleted: id }), {
      headers: { "content-type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), {
    status: 405,
    headers: { "content-type": "application/json" },
  });
};

export const config: Config = {
  path: "/api/recruitments/:id",
};
