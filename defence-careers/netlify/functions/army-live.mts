import type { Context, Config } from "@netlify/functions";

const ARMY_URL = "https://www.joinindianarmy.nic.in/";

export default async (req: Request, context: Context) => {
  try {
    const response = await fetch(ARMY_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/151 Safari/537.36",
      },
    });

    if (!response.ok) {
      return new Response(
        JSON.stringify({
          ok: false,
          status: response.status,
          message: "Official Army website could not be fetched",
        }),
        {
          status: 502,
          headers: {
            "content-type": "application/json",
          },
        }
      );
    }

    const html = await response.text();

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      }),
      {
        status: 500,
        headers: {
          "content-type": "application/json",
        },
      }
    );
  }
};

export const config: Config = {
  path: "/api/army-live",
};