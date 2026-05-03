import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET() {
  const logoPath = path.join(process.cwd(), "public", "logo.png");
  const logo = await readFile(logoPath);

  return new Response(new Uint8Array(logo), {
    headers: {
      "content-type": "image/png",
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}
