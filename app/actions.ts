"use server";

import { analyzeTindahan } from "@/lib/gemini";

export async function processImage(formData: FormData) {
  const image = formData.get("image") as File;
  if (!image) return { error: "Walang imahe na nakita." };

  try {
    const bytes = await image.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");
    const analysis = await analyzeTindahan(base64);
    return { analysis };
  } catch (error) {
    console.error("Action Error:", error);
    return { error: "Nagkamali sa pag-process ng imahe." };
  }
}
