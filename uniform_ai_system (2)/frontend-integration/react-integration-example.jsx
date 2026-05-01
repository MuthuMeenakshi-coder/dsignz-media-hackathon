// React Component Integration Example
// Copy this code to your React components

import React, { useState, useEffect } from 'react';
import UniformAIService from './api-service'; // Adjust path as needed

const UniformDecisionForm = () => {
  const [formData, setFormData] = useState({
    schoolId: '',
    academicYear: '2026',
    expectedStudents: '',
    deliveryDeadline: '',
    urgency: 'medium',
    clothCost: '',
    stitchingCost: '',
    transportCost: ''
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking');

  // Check backend connection on component mount
  useEffect(() => {
    checkBackendConnection();
  }, []);

  const checkBackendConnection = async () => {
    const healthCheck = await UniformAIService.checkHealth();
    setBackendStatus(healthCheck.success ? 'connected' : 'disconnected');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const apiResponse = await UniformAIService.getDecisionSupport(formData);
      const formattedResult = UniformAIService.formatDecisionResult(apiResponse);
      
      if (formattedResult.error) {
        setError(formattedResult.message);
      } else {
        setResult(formattedResult);
      }
    } catch (err) {
      setError('Unexpected error occurred: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="uniform-decision-form">
      {/* Backend Status Indicator */}
      <div className={`status-indicator ${backendStatus}`}>
        <span className="status-dot"></span>
        Backend: {backendStatus === 'connected' ? '✅ Connected' : '❌ Disconnected'}
        {backendStatus === 'disconnected' && (
          <button onClick={checkBackendConnection} className="retry-btn">
            Retry
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>School ID:</label>
          <input
            type="text"
            name="schoolId"
            value={formData.schoolId}
            onChange={handleInputChange}
            placeholder="e.g., SCH001"
            required
          />
        </div>

        <div className="form-group">
          <label>Academic Year:</label>
          <input
            type="text"
            name="academicYear"
            value={formData.academicYear}
            onChange={handleInputChange}
            placeholder="e.g., 2026"
            required
          />
        </div>

        <div className="form-group">
          <label>Expected Students:</label>
          <input
            type="number"
            name="expectedStudents"
            value={formData.expectedStudents}
            onChange={handleInputChange}
            placeholder="e.g., 45"
            required
          />
        </div>

        <div className="form-group">
          <label>Delivery Deadline (days):</label>
          <input
            type="number"
            name="deliveryDeadline"
            value={formData.deliveryDeadline}
            onChange={handleInputChange}
            placeholder="e.g., 30"
            required
          />
        </div>

        <div className="form-group">
          <label>Urgency:</label>
          <select
            name="urgency"
            value={formData.urgency}
            onChange={handleInputChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Optional Cost Overrides */}
        <div className="cost-overrides">
          <h4>Cost Overrides (Optional)</h4>
          
          <div className="form-group">
            <label>Cloth Cost Override:</label>
            <input
              type="number"
              step="0.01"
              name="clothCost"
              value={formData.clothCost}
              onChange={handleInputChange}
              placeholder="e.g., 25.50"
            />
          </div>

          <div className="form-group">
            <label>Stitching Cost Override:</label>
            <input
              type="number"
              step="0.01"
              name="stitchingCost"
              value={formData.stitchingCost}
              onChange={handleInputChange}
              placeholder="e.g., 15.00"
            />
          </div>

          <div className="form-group">
            <label>Transport Cost Override:</label>
            <input
              type="number"
              step="0.01"
              name="transportCost"
              value={formData.transportCost}
              onChange={handleInputChange}
              placeholder="e.g., 8.00"
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading || backendStatus !== 'connected'}
          className="submit-btn"
        >
          {loading ? 'Analyzing...' : 'Get Decision Support'}
        </button>
      </form>

      {/* Error Display */}
      {error && (
        <div className="error-message">
          <h4>❌ Error</h4>
          <p>{error}</p>
        </div>
      )}

      {/* Results Display */}
      {result && (
        <div className="results-section">
          <h3>📊 Decision Support Results</h3>
          
          <div className="result-summary">
            <div className="metric">
              <label>Risk Level:</label>
              <span className={`risk-level ${result.decision}`}>
                {result.riskLevel}
              </span>
            </div>
            
            <div className="metric">
              <label>Profit Margin:</label>
              <span className="profit">{result.profitPercent}%</span>
            </div>
            
            <div className="metric">
              <label>Delivery Risk:</label>
              <span className="delivery-risk">{result.deliveryRisk}%</span>
            </div>
          </div>

          {/* Suggestions */}
          {result.suggestions && result.suggestions.length > 0 && (
            <div className="suggestions">
              <h4>💡 AI Suggestions</h4>
              {result.suggestions.map((suggestion, index) => (
                <div key={index} className="suggestion-item">
                  <div className="suggestion-text">{suggestion.suggestion}</div>
                  <div className="confidence-score">
                    Confidence: {Math.round(suggestion.confidence * 100)}%
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Summary Stats */}
          <div className="summary-stats">
            <p>Total Suggestions: {result.summary.totalSuggestions}</p>
            <p>High Confidence: {result.summary.highConfidenceSuggestions}</p>
            <p>Average Confidence: {result.summary.avgConfidence}%</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UniformDecisionForm;