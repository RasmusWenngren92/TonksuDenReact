import { useState } from "react";

export function useErrorHandler() {
  const [error, setError] = useState(null);

  const [isLoading, setIsLoading] = useState(false);

  const handleAsync = async (asyncFunction) => {
    try {
      setIsLoading(true);

      setError(null);

      const result = await asyncFunction();

      return result;
    } catch (error) {
      setError(error.message);

      console.error("Async operation failed:", error);

      throw error; // Re-throw so calling component can handle it
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  return {
    error,

    isLoading,

    handleAsync,

    clearError,
  };
}
