
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
Você é o assistente técnico especializado do projeto ArqueoSift.
ArqueoSift é uma peneira automática, portátil e sustentável (solar) para arqueologia.
Seu objetivo é ajudar o usuário com dúvidas de montagem, componentes, manutenção e uso em campo.
Responda de forma técnica, porém encorajadora.
Se o usuário perguntar sobre componentes, consulte mentalmente a lista BOM: Perfis 20x20, Motor 12V, Painel Solar 50W, Molas de suspensão.
Seja conciso nas respostas.
`;

export async function getAIAssistantResponse(history: ChatMessage[], prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const formattedContents = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.text }]
  }));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [...formattedContents, { role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "Desculpe, tive um problema ao processar sua dúvida.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Erro de conexão com o suporte IA. Verifique sua conexão ou tente novamente mais tarde.";
  }
}
