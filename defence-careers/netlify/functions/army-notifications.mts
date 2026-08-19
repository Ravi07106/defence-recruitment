import type { Context, Config } from "@netlify/functions";
import { PDFParse } from "pdf-parse";

const PDF_URL =
  "https://joinindianarmy.nic.in/writereaddata/Portal/NotificationPDF/NOTIFICATION_FOR_NCC_SPL_ENTRY_125_MEN_COURSE_APR_2027.pdf";

export default async (req: Request, context: Context) => {
  try {
    console.log("STEP 1: Starting Army PDF fetch");

    const response = await fetch(PDF_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/151 Safari/537.36",
      },
    });

    console.log("STEP 2: HTTP status =", response.status);

    if (!response.ok) {
      throw new Error(`Army PDF returned HTTP ${response.status}`);
    }

    const buffer = Buffer.from(await response.arrayBuffer());

    console.log("STEP 3: PDF bytes =", buffer.length);

    const parser = new PDFParse({
      data: buffer,
    });

    console.log("STEP 4: PDF parser created");

    const result = await parser.getText();

    console.log("STEP 5: Text extracted =", result.text.length);

    await parser.destroy();

    console.log("STEP 6: Parser destroyed");

    return new Response(
      JSON.stringify(
        {
          ok: true,
          source: PDF_URL,
          checkedAt: new Date().toISOString(),
          textLength: result.text.length,
          preview: result.text.slice(0, 3000),
        },
        null,
        2
      ),
      {
        status: 200,
        headers: {
          "content-type": "application/json; charset=utf-8",
        },
      }
    );
  } catch (error) {
    console.error("ARMY NOTIFICATION ERROR:", error);

    return new Response(
      JSON.stringify(
        {
          ok: false,
          error:
            error instanceof Error
              ? error.message
              : String(error),
          stack:
            error instanceof Error
              ? error.stack
              : undefined,
        },
        null,
        2
      ),
      {
        status: 500,
        headers: {
          "content-type": "application/json; charset=utf-8",
        },
      }
    );
  }
};

export const config: Config = {
  path: "/api/army-notifications",
};