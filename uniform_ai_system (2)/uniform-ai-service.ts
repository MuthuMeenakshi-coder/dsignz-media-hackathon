// API Service for Uniform AI System Integration
// Copy this to your frontend project: lib/uniform-ai-service.ts

const API_BASE_URL = 'http://localhost:8000';

export interface DecisionRequest {
  school_id: string;
  academic_year: string;
  expected_students: number;
  delivery_deadline_days: number;
  urgency: 'low' | 'medium' | 'high';
  cloth_cost_override?: number;
  stitching_cost_override?: number;
  transport_cost_override?: number;
}

export interface DecisionResponse {
  decision: 'low_risk' | 'medium_risk' | 'high_risk';
  profit_percent: number;
  delivery_risk: number;
  suggestions: Array<{
    suggestion: string;
    confidence: number;
  }>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  details?: string;
}

class UniformAIService {
  // Test backend connection
  static async checkHealth(): Promise<ApiResponse<{ status: string }>> {
    try {
      const response = await fetch(`${API_BASE_URL}/`);
      const data = await response.json();
      console.log('✅ Backend connected:', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ Backend connection failed:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Main decision support API call
  static async getDecisionSupport(formData: DecisionRequest): Promise<ApiResponse<DecisionResponse>> {
    try {
      console.log('📤 Sending request:', formData);

      const response = await fetch(`${API_BASE_URL}/decision-support`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`HTTP ${response.status}: ${errorData.detail || 'Request failed'}`);
      }

      const result = await response.json();
      console.log('📥 Received response:', result);
      return { success: true, data: result };

    } catch (error) {
      console.error('❌ API Error:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error',
        details: 'Make sure the backend server is running on http://localhost:8000'
      };
    }
  }

  // Format response for UI display
  static formatDecisionResult(apiResponse: ApiResponse<DecisionResponse>) {
    if (!apiResponse.success || !apiResponse.data) {
      return {
        error: true,
        message: apiResponse.error || 'Unknown error',
        details: apiResponse.details
      };
    }

    const { data } = apiResponse;
    return {
      error: false,
      decision: data.decision,
      riskLevel: data.decision.replace('_', ' ').toUpperCase(),
      profitPercent: data.profit_percent,
      deliveryRisk: Math.round(data.delivery_risk * 100),
      suggestions: data.suggestions || [],
      summary: {
        totalSuggestions: data.suggestions?.length || 0,
        highConfidenceSuggestions: data.suggestions?.filter(s => s.confidence > 0.7).length || 0,
        avgConfidence: data.suggestions?.length > 0 
          ? Math.round((data.suggestions.reduce((sum, s) => sum + s.confidence, 0) / data.suggestions.length) * 100)
          : 0
      }
    };
  }
}

export default UniformAIService;