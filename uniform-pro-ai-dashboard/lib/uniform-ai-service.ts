// Enhanced API Service for Uniform AI System Integration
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
  decision: 'LOW' | 'MEDIUM' | 'HIGH';
  profit_percent: number;
  delivery_risk: number;
  suggestions: Array<{
    suggestion: string;
    confidence: number;
  }>;
}

export interface SchoolData {
  school_id: string;
  school_name: string;
  academic_year: string;
  total_students: number;
  total_orders: number;
}

export interface HistoricalData {
  academic_year: string;
  total_students: number;
  total_orders: number;
  profit_margin: number;
}

export interface ForecastData {
  academic_year: string;
  predicted_students: number;
  confidence: number;
  growth_rate: number;
}

export interface SizeDistribution {
  size: string;
  quantity: number;
  percentage: number;
}

export interface DashboardStats {
  total_schools: number;
  total_students: number;
  total_orders: number;
  expected_profit: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  details?: string;
}

class UniformAIService {
  // Test backend connection
  static async checkHealth(): Promise<ApiResponse<{ status: string; version?: string }>> {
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
      console.log('📤 Sending decision request:', formData);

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
      console.log('📥 Received decision response:', result);

      return { success: true, data: result };
    } catch (error) {
      console.error('❌ Decision support failed:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get all schools
  static async getSchools(): Promise<ApiResponse<SchoolData[]>> {
    try {
      const response = await fetch(`${API_BASE_URL}/schools`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to fetch schools`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('❌ Failed to fetch schools:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get historical data for a school
  static async getHistoricalData(schoolId: string): Promise<ApiResponse<HistoricalData[]>> {
    try {
      const response = await fetch(`${API_BASE_URL}/historical-data/${schoolId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to fetch historical data`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('❌ Failed to fetch historical data:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get forecasts for a school
  static async getForecasts(schoolId: string): Promise<ApiResponse<ForecastData[]>> {
    try {
      const response = await fetch(`${API_BASE_URL}/forecasts/${schoolId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to fetch forecasts`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('❌ Failed to fetch forecasts:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get size distribution for a school
  static async getSizeDistribution(schoolId: string, academicYear?: string): Promise<ApiResponse<SizeDistribution[]>> {
    try {
      const url = academicYear 
        ? `${API_BASE_URL}/size-distribution/${schoolId}?academic_year=${academicYear}`
        : `${API_BASE_URL}/size-distribution/${schoolId}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to fetch size distribution`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('❌ Failed to fetch size distribution:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get dashboard statistics
  static async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    try {
      // Add timestamp to prevent caching
      const timestamp = new Date().getTime();
      const response = await fetch(`${API_BASE_URL}/dashboard-stats?t=${timestamp}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to fetch dashboard stats`);
      }

      const result = await response.json();
      console.log('📊 Raw dashboard stats from API:', result);
      return result;
    } catch (error) {
      console.error('❌ Failed to fetch dashboard stats:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Format decision result for display
  static formatDecisionResult(apiResponse: DecisionResponse) {
    const riskColors = {
      'LOW': 'text-green-600',
      'MEDIUM': 'text-yellow-600', 
      'HIGH': 'text-red-600'
    };

    const riskLabels = {
      'LOW': 'Low Risk',
      'MEDIUM': 'Medium Risk',
      'HIGH': 'High Risk'
    };

    return {
      riskLevel: apiResponse.decision,
      riskLabel: riskLabels[apiResponse.decision] || apiResponse.decision,
      riskColor: riskColors[apiResponse.decision] || 'text-gray-600',
      profitPercent: `${apiResponse.profit_percent}%`,
      deliveryRisk: `${(apiResponse.delivery_risk * 100).toFixed(1)}%`,
      suggestions: apiResponse.suggestions || []
    };
  }

  // Format currency values
  static formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  // Format large numbers (e.g., 12400000 -> "12.4L")
  static formatLargeNumber(num: number): string {
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(1)}Cr`;
    } else if (num >= 100000) {
      return `₹${(num / 100000).toFixed(1)}L`;
    } else if (num >= 1000) {
      return `₹${(num / 1000).toFixed(1)}K`;
    }
    return `₹${num}`;
  }

  // Add new school
  static async addSchool(schoolData: NewSchoolData): Promise<ApiResponse<any>> {
    try {
      console.log('📤 Adding new school:', schoolData);

      const response = await fetch(`${API_BASE_URL}/add-school`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(schoolData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`HTTP ${response.status}: ${errorData.detail || 'Request failed'}`);
      }

      const result = await response.json();
      console.log('📥 School added:', result);

      return { success: true, data: result };
    } catch (error) {
      console.error('❌ Add school failed:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Add enrollment data
  static async addEnrollment(enrollmentData: NewEnrollmentData): Promise<ApiResponse<any>> {
    try {
      console.log('📤 Adding enrollment data:', enrollmentData);

      const response = await fetch(`${API_BASE_URL}/add-enrollment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(enrollmentData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`HTTP ${response.status}: ${errorData.detail || 'Request failed'}`);
      }

      const result = await response.json();
      console.log('📥 Enrollment added:', result);

      return { success: true, data: result };
    } catch (error) {
      console.error('❌ Add enrollment failed:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get recent additions
  static async getRecentAdditions(): Promise<ApiResponse<RecentAddition[]>> {
    try {
      const response = await fetch(`${API_BASE_URL}/recent-additions`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to fetch recent additions`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('❌ Failed to fetch recent additions:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }
}

export interface NewSchoolData {
  school_id: string;
  school_name: string;
  academic_year: string;
}

export interface NewEnrollmentData {
  school_id: string;
  class_grade: string;
  enrolled_students: number;
  academic_year?: string;
  gender?: string;
}

export interface RecentAddition {
  description: string;
  details: string;
  timestamp: string;
  type: string;
}

export default UniformAIService;