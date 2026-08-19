import { PDFParse } from "pdf-parse";

const PDF_URL =
  "https://joinindianarmy.nic.in/writereaddata/Portal/NotificationPDF/NOTIFICATION_FOR_NCC_SPL_ENTRY_125_MEN_COURSE_APR_2027.pdf";

try {
  const response = await fetch(PDF_URL);

  console.log("HTTP status:", response.status);
  console.log("Content-Type:", response.headers.get("content-type"));

  if (!response.ok) {
    throw new Error(`PDF download failed: HTTP ${response.status}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());

  console.log("Downloaded bytes:", buffer.length);

  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();
  await parser.destroy();

  console.log("Extracted characters:", result.text.length);
  console.log("\n--- FIRST 2000 CHARACTERS ---\n");
  console.log(result.text.slice(0, 2000));
} catch (error) {
  console.error("ERROR:", error);
  process.exit(1);
}