
import { GoogleGenAI, Type } from "@google/genai";
import { ShopProfile, VisualStyle, MarketingFramework, TimeOfDay, ContentType } from "../types";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const generateMarketingContent = async (params: {
  productName: string;
  contentType: ContentType;
  framework: MarketingFramework;
  timeContext: TimeOfDay;
  tone: string;
  shopProfile: ShopProfile;
}) => {
  const ai = getAIClient();
  const shopContext = `
    Brand: ${params.shopProfile.name}
    Industry: ${params.shopProfile.industry}
    Mission: ${params.shopProfile.mission}
    USP: ${params.shopProfile.uniqueSellingPoints}
    Target: ${params.shopProfile.targetAudience}
  `;

  const prompt = params.contentType === ContentType.FACT 
    ? `You are an educational AI Agent for ${params.shopProfile.name}. 
       Generate an engaging "Did You Know?" educational fact related to the ${params.shopProfile.industry} industry.
       Focus: How this fact relates to ${params.productName}.
       Tone: ${params.tone}.
       Include relevant emojis and a soft call to action.
       Return as JSON: { "headline": string, "body": string, "cta": string }`
    : `You are a world-class Ad Director for ${params.shopProfile.name}.
       Generate a high-converting sales ad using the ${params.framework} framework.
       Product: ${params.productName}.
       Time Context: ${params.timeContext} mindset.
       Tone: ${params.tone}.
       Return as JSON: { "headline": string, "body": string, "cta": string }`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          headline: { type: Type.STRING },
          body: { type: Type.STRING },
          cta: { type: Type.STRING }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateAdImage = async (params: {
  productName: string;
  shopProfile: ShopProfile;
  style: VisualStyle;
  timeContext: TimeOfDay;
}): Promise<string | undefined> => {
  const ai = getAIClient();
  
  const styleGuides: Record<VisualStyle, string> = {
    [VisualStyle.HERO]: "Premium studio product photography, clean floating product, sharp focus, neutral gradient background, high-end commercial look.",
    [VisualStyle.LIFESTYLE]: "Cinematic lifestyle shot, product in natural use by a person in an authentic setting, warm lighting, shallow depth of field.",
    [VisualStyle.BEFORE_AFTER]: "Split screen composition showing a problem on the left and the solution/product on the right, high contrast, dramatic storytelling.",
    [VisualStyle.UGC]: "Authentic social media photo style, shot on phone aesthetic, natural lighting, relatable home or street background.",
    [VisualStyle.INFOGRAPHIC]: "Flat lay top-down view with clean modern graphic elements, labels pointing to features, professional design.",
    [VisualStyle.MINIMALIST]: "Extremely clean minimalist art, soft shadows, plenty of white space, matte textures, serene atmosphere.",
    [VisualStyle.VIBRANT]: "High energy, explosive colors, motion blur, neon accents, pop-art saturation, youthful vibe.",
    [VisualStyle.LUXURY]: "Moody premium lighting, gold/silver accents, velvet/marble textures, sophisticated shadows, elite boutique feel.",
    [VisualStyle.SEASONAL]: "Themed background matching the current season (e.g. cozy winter, bright summer), festive decorations, atmospheric.",
    [VisualStyle.STORY]: "Close up on a satisfied customer's face interacting with the product, emotional connection, glowing skin, joyous atmosphere."
  };

  const timeInfluence = {
    [TimeOfDay.MORNING]: "Bright morning sunlight, crisp shadows, airy atmosphere, fresh highlights.",
    [TimeOfDay.AFTERNOON]: "Natural midday light, clear high-contrast clarity, high detail.",
    [TimeOfDay.EVENING]: "Golden hour lighting, long warm shadows, cozy atmospheric glow, amber tones."
  };

  const prompt = `Professional high-end commercial ad visual for "${params.productName}".
    Brand Context: ${params.shopProfile.name} in ${params.shopProfile.industry}.
    Visual Style: ${styleGuides[params.style]}
    Lighting: ${timeInfluence[params.timeContext]}
    Technical: 8k resolution, photorealistic, cinematic color grading, sharp focus, Unreal Engine 5 render quality.
    IMPORTANT: NO TEXT, NO LOGOS, NO WATERMARKS in the image. Focus purely on visual storytelling.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: { imageConfig: { aspectRatio: "1:1" } }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return undefined;
};
