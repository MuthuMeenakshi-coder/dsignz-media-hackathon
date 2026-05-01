// Complete Uniform Decision Form Component
// Copy this to your frontend project: components/uniform-decision-form.tsx

'use client';

import React, { useState } from 'react';
import { useUniformAI } from '../hooks/use-uniform-ai';
import { DecisionRequest } from '../lib/uniform-ai-service';

const UniformDecisionForm: React.FC = () => {
  const { isConnected, isLoading, error, result, submitDecision, clearError, checkConnection } = useUniformAI();
  
  const [formData, setFormData] = useState<DecisionRequest>({
    school_id: '',
    academic_year: '2026',
    expected_students: 0,
    delivery_deadline_days: 30,
    urgency: 'medium',
    cloth_cost_override: undefined,
    stitching_cost_override: undefined,
    transport_cost_override: undefined
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('students') || name.includes('days') || name.includes('cost') 
        ? (value === '' ? undefined : Number(value))
        : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    await submitDecision(formData);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      {/* Backend Status */}
      <div className={`flex items-center gap-3 p-4 rounded-lg mb-6 ${
        isConnected 
          ? 'bg-green-50 text-green-800 border border-green-200' 
          : 'bg-red-50 text-red-800 border border-red-200'
      }`}>
        <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
        <span className="font-medium">
          Backend: {isConnected ? '✅ Connected' : '❌ Disconnected'}
        </span>
        {!isConnected && (
          <button 
            onClick={checkConnection}
            className="ml-auto px-3 py-1 text-sm border border-current rounded hover:bg-current hover:text-white transition-colors"
          >
            Retry
          </button>
        )}
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">🎯 Uniform AI Decision Support</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              School ID *
            </label>
            <input
              type="text"
              name="school_id"
              value={formData.school_id}
              onChange={handleInputChange}
              placeholder="e.g., SCH001"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Academic Year *
            </label>
            <input
              type="text"
              name="academic_year"
              value={formData.academic_year}
              onChange={handleInputChange}
              placeholder="e.g., 2026"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expected Students *
            </label>
            <input
              type="number"
              name="expected_students"
              value={formData.expected_students || ''}
              onChange={handleInputChange}
              placeholder="e.g., 45"
              required
              min="1"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Delivery Deadline (days) *
            </label>
            <input
              type="number"
              name="delivery_deadline_days"
              value={formData.delivery_deadline_days}
              onChange={handleInputChange}
              placeholder="e.g., 30"
              required
              min="1"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Urgency Level *
            </label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        {/* Cost Overrides */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 mb-4">💰 Cost Overrides (Optional)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cloth Cost Override
              </label>
              <input
                type="number"
                step="0.01"
                name="cloth_cost_override"
                value={formData.cloth_cost_override || ''}
                onChange={handleInputChange}
                placeholder="e.g., 25.50"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Stitching Cost Override
              </label>
              <input
                type="number"
                step="0.01"
                name="stitching_cost_override"
                value={formData.stitching_cost_override || ''}
                onChange={handleInputChange}
                placeholder="e.g., 15.00"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Transport Cost Override
              </label>
              <input
                type="number"
                step="0.01"
                name="transport_cost_override"
                value={formData.transport_cost_override || ''}
                onChange={handleInputChange}
                placeholder="e.g., 8.00"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !isConnected}
          className={`w-full py-3 px-6 rounded-lg font-medium text-white transition-colors ${
            isLoading || !isConnected
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500'
          }`}
        >
          {isLoading ? '🔄 Analyzing...' : '🚀 Get AI Decision Support'}
        </button>
      </form>

      {/* Error Display */}
      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <h4 className="text-red-800 font-medium">❌ Error</h4>
          <p className="text-red-700 mt-1">{error}</p>
        </div>
      )}

      {/* Results Display */}
      {result && !result.error && (
        <div className="mt-8 p-6 bg-gray-50 rounded-lg border">
          <h3 className="text-xl font-bold text-gray-900 mb-6">📊 AI Decision Results</h3>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg border">
              <div className="text-sm text-gray-500 uppercase tracking-wide">Risk Level</div>
              <div className={`text-2xl font-bold mt-1 ${
                result.decision === 'low_risk' ? 'text-green-600' :
                result.decision === 'medium_risk' ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {result.riskLevel}
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border">
              <div className="text-sm text-gray-500 uppercase tracking-wide">Profit Margin</div>
              <div className="text-2xl font-bold text-green-600 mt-1">
                {result.profitPercent}%
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border">
              <div className="text-sm text-gray-500 uppercase tracking-wide">Delivery Risk</div>
              <div className="text-2xl font-bold text-red-600 mt-1">
                {result.deliveryRisk}%
              </div>
            </div>
          </div>

          {/* AI Suggestions */}
          {result.suggestions && result.suggestions.length > 0 && (
            <div className="bg-white p-6 rounded-lg border">
              <h4 className="text-lg font-medium text-gray-900 mb-4">💡 AI Recommendations</h4>
              <div className="space-y-3">
                {result.suggestions.map((suggestion: any, index: number) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <div className="flex-1">
                      <p className="text-gray-800">{suggestion.suggestion}</p>
                      <div className="text-sm text-blue-600 mt-1">
                        Confidence: {Math.round(suggestion.confidence * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Summary */}
              <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600">
                <p>📈 {result.summary.totalSuggestions} total suggestions • {result.summary.highConfidenceSuggestions} high confidence • {result.summary.avgConfidence}% average confidence</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UniformDecisionForm;