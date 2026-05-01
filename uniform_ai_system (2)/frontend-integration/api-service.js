// API Service for Uniform AI System Integration
// Copy this file to your frontend project (src/services/ or src/api/)

const API_BASE_URL = 'http://localhost:8000';

class UniformAIService {
  // Test backend connection
  static async checkHealth() {
    try {
      const response = await fetch(`${API_BASE_URL}/`);
      const data = await response.json();
      console.log('✅ Backend connected:', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ Backend connection failed:', error);
      return { success: false, error: error.message };
    }
  }

  // Main decision support API call
  static async getDecisionSupport(formData) {
    try {
      const payload = {
        school_id: formData.schoolId || formData.school_id || 'SCH001',
        academic_year: formData.academicYear || formData.academic_year || '2026',
        expected_students: parseInt(formData.expectedStudents || formData.expected_students || 0),
        delivery_deadline_days: parseInt(formData.deliveryDeadline || formData.delivery_deadline_days || 30),
        urgency: formData.urgency || 'medium',
        cloth_cost_override: formData.clothCost ? parseFloat(formData.clothCost) : null,
        stitching_cost_override: formData.stitchingCost ? parseFloat(formData.stitchingCost) : null,
        transport_cost_override: formData.transportCost ? parseFloat(formData.transportCost) : null
      };

      console.log('📤 Sending request:', payload);

      const response = await fetch(`${API_BASE_URL}/decision-support`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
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
        error: error.message,
        details: 'Make sure the backend server is running on http://localhost:8000'
      };
    }
  }

  // Format response for UI display
  static formatDecisionResult(apiResponse) {
    if (!apiResponse.success) {
      return {
        error: true,
        message: apiResponse.error,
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

// Example usage:
/*
import UniformAIService from './api-service';

// Test connection
const testConnection = async () => {
  const result = await UniformAIService.checkHealth();
  if (result.success) {
    console.log('Backend is ready!');
  }
};

// Submit form
const handleFormSubmit = async (formData) => {
  const result = await UniformAIService.getDecisionSupport(formData);
  const formatted = UniformAIService.formatDecisionResult(result);
  
  if (formatted.error) {
    setError(formatted.message);
  } else {
    setDecisionResult(formatted);
  }
};
*/