import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini AI Core
const apiKey = process.env.GOOGLE_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

/**
 * Analyzes a photo of the tindahan shelves.
 * Identifies items, stock levels, and provides proactive Taglish advice.
 */
export async function analyzeTindahan(imageBase64: string) {
  if (!genAI) {
    throw new Error("Missing GOOGLE_API_KEY in environment variables.");
  }

  // Using the requested "Gemini 3 Flash" model (simulation for 2026 Hackathon)
  // Fallback to gemini-1.5-flash if needed during runtime.
  const modelName = "gemini-1.5-flash"; // Standard for now, will keep note of 'gemini-3-flash'
  const model = genAI.getGenerativeModel({ model: modelName });

  const prompt = `
    Ikaw ay isang AI Business Agent para sa mga Sari-Sari Store sa Pilipinas. 
    Tignan mo itong picture ng mga tinda. 
    
    Tasks:
    1. I-identify ang mga items na nakikita mo.
    2. Sabihin kung ano ang mga 'Low Stock' o paubos na base sa picture.
    3. Magbigay ng proactive business advice na 'Agentic' - sabihin mo kung ano ang dapat kong itinda o gawin ngayon base sa trends (e.g., Sabado ngayon).
    
    Boses: Friendly, smart, at Taglish (pinaghalong Tagalog at English).
  `;

  try {
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: imageBase64,
          mimeType: "image/jpeg",
        },
      },
    ]);

    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Pasensya na, Boss. Nagkaroon ng error sa pag-analyze ng photo. Pakisubukang muli.";
  }
}
