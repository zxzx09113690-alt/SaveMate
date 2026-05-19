import { GoogleGenAI, Type } from "@google/genai";
import 'dotenv/config';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function run() {
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-lite",
        contents: "ข้าว20บาท",
        config: {
          systemInstruction: "You are a specialized financial data extractor. Determine if the user's input contains a financial transaction (income or expense). If it does, extract the details and set isTransaction to true. If it doesn't, set isTransaction to false and provide a polite message in Thai.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isTransaction: { type: Type.BOOLEAN },
              amount: { type: Type.NUMBER },
              category: { type: Type.STRING },
              note: { type: Type.STRING },
              type: { type: Type.STRING },
              message: { type: Type.STRING }
            },
            required: ["isTransaction"]
          },
        },
    });
    console.log(response.text);
  } catch (e) {
    console.error(e);
  }
}

run();
