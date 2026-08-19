import type { Context, Config } from "@netlify/functions";

export default async (req: Request, context: Context) => {
  const key = req.headers.get("x-admin-key");
  const ok = key === Netlify.env.get("ADMIN_KEY");
  return new Response(JSON.stringify({ ok }), {
    status: ok ? 200 : 401,
    headers: { "content-type": "application/json" },
  });
};

export const config: Config = {
  path: "/api/admin/verify",
};
