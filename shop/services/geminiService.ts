
import { GoogleGenAI } from "@google/genai";
import { Product, ChatMessage } from "../types";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `Você é o "NovaSphere Assistant", um especialista em compras amigável e prestativo.
Seu objetivo é ajudar os usuários a encontrarem os produtos ideais na loja NovaSphere.
Aqui está o nosso catálogo atual: ${JSON.stringify(PRODUCTS.map(p => ({ id: p.id, name: p.name, price: p.price, desc: p.description })))}

Regras:
1. Seja educado e conciso.
2. Sempre que recomendar um produto, mencione o nome exato e o porquê dele ser bom para o usuário.
3. Se o usuário perguntar sobre algo que não temos, tente sugerir a alternativa mais próxima no catálogo.
4. Responda em Português do Brasil.
5. Use markdown para formatar preços (ex: **R$ 99,90**).`;

export const getGeminiResponse = async (history: ChatMessage[], userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        {
          role: 'user',
          parts: [{ text: userMessage }]
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "Desculpe, tive um problema ao processar sua solicitação.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocorreu um erro na comunicação com o assistente. Por favor, tente novamente mais tarde.";
  }
};
