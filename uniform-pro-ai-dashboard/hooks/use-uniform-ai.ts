// Enhanced React Hook for Uniform AI Integration
import { useState, useEffect } from 'react';
import UniformAIService, { 
  DecisionRequest, 
  DecisionResponse, 
  SchoolData,
  HistoricalData,
  ForecastData,
  SizeDistribution,
  DashboardStats,
  ApiResponse 
} from '../lib/uniform-ai-service';

export interface UseUniformAIReturn {
  // Connection state
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Data state
  schools: SchoolData[];
  dashboardStats: DashboardStats | null;
  historicalData: HistoricalData[];
  forecasts: ForecastData[];
  sizeDistribution: SizeDistribution[];
  decisionResult: any | null;
  
  // Actions
  checkConnection: () => Promise<void>;
  loadSchools: () => Promise<void>;
  loadDashboardStats: () => Promise<void>;
  loadHistoricalData: (schoolId: string) => Promise<void>;
  loadForecasts: (schoolId: string) => Promise<void>;
  loadSizeDistribution: (schoolId: string, academicYear?: string) => Promise<void>;
  submitDecision: (data: DecisionRequest) => Promise<void>;
  addSchool: (schoolData: any) => Promise<any>;
  addEnrollment: (enrollmentData: any) => Promise<any>;
  clearError: () => void;
  clearData: () => void;
}

export const useUniformAI = (): UseUniformAIReturn => {
  // Connection state
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Data state
  const [schools, setSchools] = useState<SchoolData[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [forecasts, setForecasts] = useState<ForecastData[]>([]);
  const [sizeDistribution, setSizeDistribution] = useState<SizeDistribution[]>([]);
  const [decisionResult, setDecisionResult] = useState<any | null>(null);

  // Check backend connection
  const checkConnection = async () => {
    try {
      setIsLoading(true);
      const response = await UniformAIService.checkHealth();
      setIsConnected(response.success);
      if (!response.success) {
        setError(response.error || 'Connection failed');
      } else {
        setError(null);
      }
    } catch (err) {
      setIsConnected(false);
      setError('Failed to check connection');
    } finally {
      setIsLoading(false);
    }
  };

  // Load all schools
  const loadSchools = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await UniformAIService.getSchools();
      if (response.success && response.data) {
        setSchools(response.data);
      } else {
        setError(response.error || 'Failed to load schools');
      }
    } catch (err) {
      setError('Failed to load schools');
    } finally {
      setIsLoading(false);
    }
  };

  // Load dashboard statistics
  const loadDashboardStats = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('🔄 Loading dashboard stats...');
      const response = await UniformAIService.getDashboardStats();
      console.log('📊 Dashboard stats response:', response);
      
      if (response.success && response.data) {
        console.log('✅ Setting dashboard stats:', response.data);
        setDashboardStats(response.data);
      } else {
        console.error('❌ Dashboard stats error:', response.error);
        setError(response.error || 'Failed to load dashboard stats');
      }
    } catch (err) {
      console.error('❌ Dashboard stats exception:', err);
      setError('Failed to load dashboard stats');
    } finally {
      setIsLoading(false);
    }
  };

  // Load historical data for a school
  const loadHistoricalData = async (schoolId: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await UniformAIService.getHistoricalData(schoolId);
      if (response.success && response.data) {
        setHistoricalData(response.data);
      } else {
        setError(response.error || 'Failed to load historical data');
        setHistoricalData([]);
      }
    } catch (err) {
      setError('Failed to load historical data');
      setHistoricalData([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Load forecasts for a school
  const loadForecasts = async (schoolId: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await UniformAIService.getForecasts(schoolId);
      if (response.success && response.data) {
        setForecasts(response.data);
      } else {
        setError(response.error || 'Failed to load forecasts');
        setForecasts([]);
      }
    } catch (err) {
      setError('Failed to load forecasts');
      setForecasts([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Load size distribution for a school
  const loadSizeDistribution = async (schoolId: string, academicYear?: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await UniformAIService.getSizeDistribution(schoolId, academicYear);
      if (response.success && response.data) {
        setSizeDistribution(response.data);
      } else {
        setError(response.error || 'Failed to load size distribution');
        setSizeDistribution([]);
      }
    } catch (err) {
      setError('Failed to load size distribution');
      setSizeDistribution([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Submit decision request
  const submitDecision = async (data: DecisionRequest) => {
    try {
      setIsLoading(true);
      setError(null);
      setDecisionResult(null);

      const apiResponse = await UniformAIService.getDecisionSupport(data);
      
      if (apiResponse.success && apiResponse.data) {
        const formattedResult = UniformAIService.formatDecisionResult(apiResponse.data);
        setDecisionResult(formattedResult);
      } else {
        setError(apiResponse.error || 'Decision support failed');
      }
    } catch (err) {
      setError('Failed to get decision support');
    } finally {
      setIsLoading(false);
    }
  };

  // Add new school
  const addSchool = async (schoolData: any) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await UniformAIService.addSchool(schoolData);
      if (response.success) {
        // Refresh schools list
        await loadSchools();
        return response;
      } else {
        setError(response.error || 'Failed to add school');
        return response;
      }
    } catch (err) {
      setError('Failed to add school');
      return { success: false, error: 'Failed to add school' };
    } finally {
      setIsLoading(false);
    }
  };

  // Add enrollment data
  const addEnrollment = async (enrollmentData: any) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await UniformAIService.addEnrollment(enrollmentData);
      if (response.success) {
        return response;
      } else {
        setError(response.error || 'Failed to add enrollment');
        return response;
      }
    } catch (err) {
      setError('Failed to add enrollment');
      return { success: false, error: 'Failed to add enrollment' };
    } finally {
      setIsLoading(false);
    }
  };

  // Clear error
  const clearError = () => {
    setError(null);
  };

  // Clear all data
  const clearData = () => {
    setSchools([]);
    setDashboardStats(null);
    setHistoricalData([]);
    setForecasts([]);
    setSizeDistribution([]);
    setDecisionResult(null);
    setError(null);
  };

  // Auto-check connection on mount
  useEffect(() => {
    checkConnection();
  }, []);

  return {
    // Connection state
    isConnected,
    isLoading,
    error,
    
    // Data state
    schools,
    dashboardStats,
    historicalData,
    forecasts,
    sizeDistribution,
    decisionResult,
    
    // Actions
    checkConnection,
    loadSchools,
    loadDashboardStats,
    loadHistoricalData,
    loadForecasts,
    loadSizeDistribution,
    submitDecision,
    addSchool,
    addEnrollment,
    clearError,
    clearData,
  };
};