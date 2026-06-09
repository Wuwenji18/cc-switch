import { useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
  fetchModelsForConfig,
  showFetchModelsError,
  type FetchedModel,
} from "@/lib/api/model-fetch";

export interface UseFetchModelsOptions {
  baseUrl: string;
  apiKey: string;
  /** When true, baseUrl is treated as a full models endpoint URL */
  isFullUrl?: boolean;
  /** Explicit models endpoint URL (overrides auto-detection) */
  modelsUrl?: string;
}

export interface UseFetchModelsReturn {
  fetchedModels: FetchedModel[];
  isFetchingModels: boolean;
  handleFetchModels: () => void;
}

/**
 * Shared hook that encapsulates the model-fetching logic duplicated
 * across Claude, Codex, Gemini, Hermes, OpenClaw, and OpenCode form fields.
 */
export function useFetchModels({
  baseUrl,
  apiKey,
  isFullUrl,
  modelsUrl,
}: UseFetchModelsOptions): UseFetchModelsReturn {
  const { t } = useTranslation();
  const [fetchedModels, setFetchedModels] = useState<FetchedModel[]>([]);
  const [isFetchingModels, setIsFetchingModels] = useState(false);

  const handleFetchModels = useCallback(() => {
    if (!baseUrl || !apiKey) {
      showFetchModelsError(null, t, {
        hasApiKey: !!apiKey,
        hasBaseUrl: !!baseUrl,
      });
      return;
    }
    setIsFetchingModels(true);
    fetchModelsForConfig(baseUrl, apiKey, isFullUrl, modelsUrl)
      .then((models) => {
        setFetchedModels(models);
        if (models.length === 0) {
          toast.info(t("providerForm.fetchModelsEmpty"));
        } else {
          toast.success(
            t("providerForm.fetchModelsSuccess", { count: models.length }),
          );
        }
      })
      .catch((err) => {
        console.warn("[ModelFetch] Failed:", err);
        showFetchModelsError(err, t);
      })
      .finally(() => setIsFetchingModels(false));
  }, [baseUrl, apiKey, isFullUrl, modelsUrl, t]);

  return { fetchedModels, isFetchingModels, handleFetchModels };
}
