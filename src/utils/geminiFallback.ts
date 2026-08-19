import { GeminiModel } from "../components/ApiKeySettingsModal";

export const FALLBACK_MODELS: GeminiModel[] = [
  "gemini-3-flash-preview",
  "gemini-3-pro-preview",
  "gemini-2.5-flash",
];

export interface GeminiStepResult<T = any> {
  success: boolean;
  modelUsed?: GeminiModel;
  data?: T;
  errorRaw?: string;
  statusText: string;
}

/**
 * Execute Gemini API request with automatic retry fallback mechanism.
 * If current model encounters API error/quota limit (e.g. 429), it automatically retries
 * with the next model in the fallback chain while preserving previous step results.
 */
export async function executeGeminiWithFallback<T>(
  apiEndpoint: string,
  payload: any,
  onModelAttempt?: (model: GeminiModel) => void
): Promise<GeminiStepResult<T>> {
  const userApiKey = localStorage.getItem("gemini_api_key") || "";
  const selectedModel = (localStorage.getItem("gemini_selected_model") as GeminiModel) || "gemini-3-flash-preview";

  // Reorder fallback models list so user's selected model is tried first
  const modelsToTry: GeminiModel[] = Array.from(
    new Set([selectedModel, ...FALLBACK_MODELS])
  );

  let lastError = "";

  for (const model of modelsToTry) {
    if (onModelAttempt) {
      onModelAttempt(model);
    }

    try {
      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-gemini-api-key": userApiKey,
        },
        body: JSON.stringify({
          ...payload,
          model: model,
          userApiKey: userApiKey,
        }),
      });

      if (response.ok) {
        const resultData = await response.json();
        return {
          success: true,
          modelUsed: model,
          data: resultData,
          statusText: "Hoàn tất",
        };
      } else {
        const errText = await response.text();
        lastError = `API Error ${response.status}: ${errText || response.statusText}`;
        console.warn(`Model ${model} failed with ${lastError}, retrying with fallback model...`);
      }
    } catch (err: any) {
      lastError = err.message || "Network Error";
      console.warn(`Model ${model} network error: ${lastError}, retrying...`);
    }
  }

  // If all models fail in fallback chain:
  return {
    success: false,
    errorRaw: lastError || "429 RESOURCE_EXHAUSTED / ALL MODELS FAILED",
    statusText: "Đã dừng do lỗi",
  };
}
