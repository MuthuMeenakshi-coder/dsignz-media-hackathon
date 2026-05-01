// React Hook for Uniform AI Integration
// Copy this to your frontend project: hooks/use-uniform-ai.ts

import { useState, useEffect } from 'react';
import UniformAIService, { DecisionRequest, DecisionResponse, ApiResponse } from '../lib/uniform-ai-service';

export interface UseUniformAIReturn {
  // State
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
  result: any | null;
  
  // Actions
  checkConnection: () => Promise<void>;
  submitDecision: (data: DecisionRequest) => Promise<void>;
  clearError: () => void;
  clearResult: () => void;
}

export const useUniformAI = (): UseUniformAIReturn => {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any | null>(null);

  // Check backend connection
  const checkConnection = async () => {
    try {
      const response = await UniformAIService.checkHealth();
      setIsConnected(response.success);
      if (!response.success) {
        setError(response.error || 'Connection failed');
      }
    } catch (err) {
      setIsConnected(false);
      setError('Failed to check connection');
    }
  };

  // Submit decision request
  const submitDecision = async (data: DecisionRequest) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const apiResponse = await UniformAIService.getDecisionSupport(data);
      const formattedResult = UniformAIService.formatDecisionResult(apiResponse);
      
      if (formattedResult.error) {
        setError(formattedResult.message || 'Request failed');
      } else {
        setResult(formattedResult);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  // Clear error
  const clearError = () => setError(null);

  // Clear result
  const clearResult = () => setResult(null);

  // Check connection on mount
  useEffect(() => {
    checkConnection();
  }, []);

  return {
    isConnected,
    isLoading,
    error,
    result,
    checkConnection,
    submitDecision,
    clearError,
    clearResult
  };
};