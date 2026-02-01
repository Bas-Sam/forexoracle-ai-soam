
import { GoogleGenAI, Type } from "@google/genai";
import { ForexAnalysis, Trend } from "../types";

export const analyzeCurrencyPair = async (targetCurrency: string, baseCurrency: string): Promise<ForexAnalysis> => {
  // Re-initialize to ensure fresh environment key access if needed
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const MODEL_NAME = 'gemini-2.5-flash-lite';

  try {
    const prompt = `
      Analyze the future performance of the currency pair ${targetCurrency}/${baseCurrency}.
      
      Predict the movement of ${targetCurrency} RELATIVE to ${baseCurrency}. 
      - If ${targetCurrency} will strengthen against ${baseCurrency}, the prediction is RISE.
      - If ${targetCurrency} will weaken against ${baseCurrency}, the prediction is FALL.
      
      Perform a deep sentiment analysis based on:
      1. Recent economic news (inflation, interest rates, GDP) for both currency regions.
      2. Geopolitical stability and its impact on this specific pair.
      3. Central bank policies (e.g., Fed vs ECB, or SNB vs BoJ).
      
      You MUST use the Google Search tool to find the absolute latest data from today or this week.
      
      The output must be a structured JSON object.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        // tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            targetCurrency: { type: Type.STRING },
            baseCurrency: { type: Type.STRING },
            prediction: { type: Type.STRING, enum: ["RISE", "FALL", "NEUTRAL"] },
            confidenceScore: { type: Type.INTEGER },
            reasoning: { type: Type.STRING, description: "A concise summary of the verdict." },
            detailedThinking: { type: Type.STRING, description: "Detailed step-by-step analysis of why this conclusion was reached." },
            keyFactors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  impact: { type: Type.STRING, enum: ["HIGH", "MEDIUM", "LOW"] },
                  sentiment: { type: Type.STRING, enum: ["POSITIVE", "NEGATIVE", "NEUTRAL"] },
                  source: { type: Type.STRING },
                  url: { type: Type.STRING }
                },
                required: ["title", "impact", "sentiment"]
              }
            }
          },
          required: ["targetCurrency", "baseCurrency", "prediction", "confidenceScore", "reasoning", "detailedThinking", "keyFactors"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from Gemini.");
    }

    const data = JSON.parse(text);

    // Extract grounding URLs to supplement the news factors if they are available in metadata
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks && data.keyFactors) {
        // Attempt to enrich data with search links if the model didn't fill them in the JSON
        data.keyFactors = data.keyFactors.map((factor: any, idx: number) => {
            if (!factor.url && groundingChunks[idx]?.web?.uri) {
                return { ...factor, url: groundingChunks[idx].web.uri, source: groundingChunks[idx].web.title || factor.source };
            }
            return factor;
        });
    }

    return {
      ...data,
      timestamp: new Date().toISOString()
    } as ForexAnalysis;

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to analyze currency pair. Please try again.");
  }
};
