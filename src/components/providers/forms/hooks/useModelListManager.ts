import { useState, useRef, useCallback } from "react";

/**
 * Shared hook for managing a dynamic list of models in provider forms.
 *
 * Provides stable React keys, add/remove helpers, and per-item expand state —
 * logic that was duplicated in HermesFormFields and OpenClawFormFields.
 */
export function useModelListManager<T>(
  models: T[],
  onModelsChange: (models: T[]) => void,
  createEmptyModel: () => T,
) {
  const [expandedModels, setExpandedModels] = useState<Record<number, boolean>>(
    {},
  );

  // Stable list keys — use a ref so adding/removing rows doesn't re-mount
  // unrelated inputs (which would drop focus mid-typing).
  const modelKeysRef = useRef<string[]>([]);
  while (modelKeysRef.current.length < models.length) {
    modelKeysRef.current.push(crypto.randomUUID());
  }
  if (modelKeysRef.current.length > models.length) {
    modelKeysRef.current.length = models.length;
  }
  const modelKeys = modelKeysRef.current;

  const handleAddModel = useCallback(() => {
    modelKeysRef.current.push(crypto.randomUUID());
    onModelsChange([...models, createEmptyModel()]);
  }, [models, onModelsChange, createEmptyModel]);

  const handleRemoveModel = useCallback(
    (index: number) => {
      modelKeysRef.current.splice(index, 1);
      const next = [...models];
      next.splice(index, 1);
      onModelsChange(next);
      setExpandedModels((prev) => {
        const updated = { ...prev };
        delete updated[index];
        return updated;
      });
    },
    [models, onModelsChange],
  );

  const handleModelChange = useCallback(
    (index: number, field: keyof T, value: unknown) => {
      const next = [...models];
      next[index] = { ...next[index], [field]: value };
      onModelsChange(next);
    },
    [models, onModelsChange],
  );

  const toggleModelAdvanced = useCallback((index: number) => {
    setExpandedModels((prev) => ({ ...prev, [index]: !prev[index] }));
  }, []);

  return {
    modelKeys,
    expandedModels,
    handleAddModel,
    handleRemoveModel,
    handleModelChange,
    toggleModelAdvanced,
  };
}
