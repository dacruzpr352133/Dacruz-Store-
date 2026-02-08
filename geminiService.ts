
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMarketIntelligence = async (inventory: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyse this inventory and suggest 3 new streetwear drop ideas and price optimizations: ${JSON.stringify(inventory)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  concept: { type: Type.STRING },
                  reasoning: { type: Type.STRING },
                  suggestedPrice: { type: Type.NUMBER }
                },
                required: ["concept", "reasoning", "suggestedPrice"]
              }
            }
          },
          required: ["suggestions"]
        }
      }
    });
    return JSON.parse(response.text).suggestions;
  } catch (err) {
    console.error("Gemini Market Intel Error:", err);
    return [];
  }
};

export const getLookbookRecommendation = async (imageB64: string, products: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: imageB64.split(',')[1],
          },
        },
        {
          text: `You are a world-class streetwear stylist. Analyze the person's current outfit and vibe in this image. Recommend exactly 2 products from our catalog that would elevate their look. 
          Catalog: ${JSON.stringify(products.map(p => ({ id: p.id, name: p.name })))}. 
          Return a JSON object with a 'styleAnalysis' (string) and 'recommendations' (array of product IDs).`,
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            styleAnalysis: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["styleAnalysis", "recommendations"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (err) {
    console.error("Lookbook Error:", err);
    return null;
  }
};

export const getTrendResearch = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Perform deep research on this streetwear trend: ${query}. Focus on 2025 predictions and current market shifts.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return {
      text,
      sources: sources.map((chunk: any) => chunk.web).filter(Boolean)
    };
  } catch (err) {
    console.error("Trend Research Error:", err);
    return { text: "Erro ao realizar pesquisa de tendências.", sources: [] };
  }
};
