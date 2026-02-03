import { GoogleGenAI, Type } from "@google/genai";

// Note: Creating fresh instances per call to ensure latest API keys are used from process.env
export class VibeFlowOrchestrator {
  getAI() {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    return new GoogleGenAI({ apiKey });
  }

  async runUnderstandingAgent(idea) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are the Lead Strategist. Analyze this project vision: "${idea}". 
      Define the project title, core goal, and success metrics.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            project_title: { type: Type.STRING },
            goal: { type: Type.STRING },
            constraints: { type: Type.ARRAY, items: { type: Type.STRING } },
            success_criteria: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["project_title", "goal", "constraints", "success_criteria"],
        },
        thinkingConfig: { thinkingBudget: 4000 },
      },
    });
    return JSON.parse(response.text || '{}');
  }

  async runReasoningAgent(understanding) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are a Senior Systems Architect. Perform a marathon-level analysis on this blueprint: ${JSON.stringify(understanding)}.
      Break it into components and identify deep logical dependencies. Show your thinking steps.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            components: { type: Type.ARRAY, items: { type: Type.STRING } },
            dependencies: { type: Type.ARRAY, items: { type: Type.STRING } },
            challenges: { type: Type.ARRAY, items: { type: Type.STRING } },
            thinking_steps: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["components", "dependencies", "challenges", "thinking_steps"],
        },
        thinkingConfig: { thinkingBudget: 16000 },
      },
    });
    return JSON.parse(response.text || '{}');
  }

  async generateBrandAssets(title, goal) {
    const ai = this.getAI();
    const strategyResponse = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Develop a visual brand identity strategy for a project named "${title}" aiming to "${goal}". 
      Return JSON with colorPalette (hex codes), typography (font name), and a visual_prompt for logo generation.`,
      config: { responseMimeType: "application/json" },
    });
    const strategy = JSON.parse(strategyResponse.text || '{}');

    const logoResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: `A professional, high-fidelity, brand-consistent minimalist logo for "${title}". Style: ${strategy.visual_prompt}. 1K resolution, clean vector feel.` }],
      },
      config: {
        imageConfig: { aspectRatio: "1:1", imageSize: "1K" },
      },
    });

    let logoUrl = '';
    for (const part of logoResponse.candidates[0].content.parts) {
      if (part.inlineData) {
        logoUrl = `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    return {
      logoUrl,
      colorPalette: strategy.colorPalette || ['#6366f1'],
      typography: strategy.typography || 'Inter',
    };
  }

  async runDesignAgent(reasoning) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Design a high-fidelity technical stack and data flow for these components: ${JSON.stringify(reasoning)}.
      Use Google Search to find current (2025-2026) stable versions of the libraries you recommend.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            architecture: { type: Type.STRING },
            data_flow: { type: Type.STRING },
            recommended_stack: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  version_context: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    if (response.candidates?.[0]?.groundingMetadata) {
      result.grounding_metadata = response.candidates[0].groundingMetadata;
    }
    return result;
  }

  async runVerificationAgent(blueprint) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are the Vibe Engineer and QA Auditor. Critically verify if this technical design aligns with the creative brand vision: ${JSON.stringify(blueprint)}.
      Provide a vibe_check score and identified risks.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            risks: { type: Type.ARRAY, items: { type: Type.STRING } },
            vibe_check: { type: Type.STRING },
            final_verdict: { type: Type.STRING },
          },
        },
        thinkingConfig: { thinkingBudget: 12000 },
      },
    });
    return JSON.parse(response.text || '{}');
  }
}