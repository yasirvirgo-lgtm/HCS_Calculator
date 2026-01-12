
import { GoogleGenAI } from "@google/genai";
import { CloudService, SelectionItem } from "../types";

export const getCloudInsights = async (
  selections: SelectionItem[],
  services: CloudService[]
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const currentSetup = selections.map(s => {
    const service = services.find(srv => srv.id === s.serviceId);
    return `${service?.name}: Qty ${s.quantity} for ${s.months} months`;
  }).join(', ');

  const prompt = `
    As a Huawei Cloud Solutions Architect, analyze the following cloud resource configuration and provide 3-4 professional recommendations for cost optimization or architectural improvements.
    
    Configuration:
    ${currentSetup}
    
    Provide your response in clear Markdown bullets. Be specific about Huawei Cloud best practices.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "No insights available at this moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to fetch AI insights. Please check your configuration.";
  }
};
