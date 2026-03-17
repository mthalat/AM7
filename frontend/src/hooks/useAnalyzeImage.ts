import { useMutation } from "@tanstack/react-query";

const API_URL = import.meta.env.VITE_API_URL ?? "";

async function analyzeImage(image: string): Promise<{ ingredients: string[] }> {
  const res = await fetch(`${API_URL}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Unknown error" }));
    throw new Error(err.error ?? `HTTP ${res.status}`);
  }

  return res.json();
}

export function useAnalyzeImage(options?: {
  mutation?: {
    onSuccess?: (data: { ingredients: string[] }) => void;
    onError?: (err: Error) => void;
  };
}) {
  return useMutation({
    mutationFn: (vars: { data: { image: string } }) =>
      analyzeImage(vars.data.image),
    onSuccess: options?.mutation?.onSuccess,
    onError: options?.mutation?.onError,
  });
}
