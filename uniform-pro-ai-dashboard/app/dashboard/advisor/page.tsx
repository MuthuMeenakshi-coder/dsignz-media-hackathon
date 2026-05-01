'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { useUniformAI } from '@/hooks/use-uniform-ai';
import { DecisionRequest } from '@/lib/uniform-ai-service';

export default function AdvisorPage() {
  const { 
    isConnected, 
    isLoading, 
    error, 
    decisionResult, 
    submitDecision,
    clearError 
  } = useUniformAI();

  const [formData, setFormData] = useState<DecisionRequest>({
    school_id: '',
    academic_year: '2026',
    expected_students: 0,
    delivery_deadline_days: 30,
    urgency: 'medium',
    cloth_cost_override: undefined,
    stitching_cost_override: undefined,
    transport_cost_override: undefined,
  });

  const handleInputChange = (field: keyof DecisionRequest, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.school_id || !formData.expected_students) {
      return;
    }
    await submitDecision(formData);
  };

  const getRiskBadgeVariant = (risk: string) => {
    switch (risk) {
      case 'LOW': return 'default';
      case 'MEDIUM': return 'secondary';
      case 'HIGH': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Brain className="h-8 w-8 text-blue-600" />
            Smart Advisor
          </h1>
          <p className="text-muted-foreground mt-1">AI-powered decision support for uniform production planning.</p>
        </div>
        <div className="flex items-center gap-2">
          {isConnected ? (
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle className="h-4 w-4" />
              <span className="text-sm">AI System Online</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm">AI System Offline</span>
            </div>
          )}
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-sm">{error}</span>
              </div>
              <Button variant="outline" size="sm" onClick={clearError}>
                Dismiss
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Decision Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Decision Parameters</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* School ID */}
              <div className="space-y-2">
                <Label htmlFor="school_id" className="text-foreground">School ID</Label>
                <Input
                  id="school_id"
                  placeholder="e.g., SCH001"
                  value={formData.school_id}
                  onChange={(e) => handleInputChange('school_id', e.target.value)}
                  className="text-foreground bg-input border-border"
                  required
                />
              </div>

              {/* Academic Year */}
              <div className="space-y-2">
                <Label htmlFor="academic_year" className="text-foreground">Academic Year</Label>
                <Select 
                  value={formData.academic_year} 
                  onValueChange={(value) => handleInputChange('academic_year', value)}
                >
                  <SelectTrigger className="text-foreground bg-input border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground border-border">
                    <SelectItem value="2025" className="text-foreground">2025</SelectItem>
                    <SelectItem value="2026" className="text-foreground">2026</SelectItem>
                    <SelectItem value="2027" className="text-foreground">2027</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Expected Students */}
              <div className="space-y-2">
                <Label htmlFor="expected_students" className="text-foreground">Expected Students</Label>
                <Input
                  id="expected_students"
                  type="number"
                  placeholder="e.g., 450"
                  value={formData.expected_students || ''}
                  onChange={(e) => handleInputChange('expected_students', parseInt(e.target.value) || 0)}
                  className="text-foreground bg-input border-border"
                  required
                />
              </div>

              {/* Delivery Deadline */}
              <div className="space-y-2">
                <Label htmlFor="delivery_deadline" className="text-foreground">Delivery Deadline (Days)</Label>
                <Input
                  id="delivery_deadline"
                  type="number"
                  placeholder="e.g., 30"
                  value={formData.delivery_deadline_days}
                  onChange={(e) => handleInputChange('delivery_deadline_days', parseInt(e.target.value) || 30)}
                  className="text-foreground bg-input border-border"
                />
              </div>

              {/* Urgency */}
              <div className="space-y-2">
                <Label htmlFor="urgency" className="text-foreground">Urgency Level</Label>
                <Select 
                  value={formData.urgency} 
                  onValueChange={(value: 'low' | 'medium' | 'high') => handleInputChange('urgency', value)}
                >
                  <SelectTrigger className="text-foreground bg-input border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground border-border">
                    <SelectItem value="low" className="text-foreground">Low</SelectItem>
                    <SelectItem value="medium" className="text-foreground">Medium</SelectItem>
                    <SelectItem value="high" className="text-foreground">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Cost Overrides */}
              <div className="space-y-4">
                <Label className="text-sm font-medium text-foreground">Cost Overrides (Optional)</Label>
                
                <div className="space-y-2">
                  <Label htmlFor="cloth_cost" className="text-sm text-foreground">Cloth Cost per Unit (₹)</Label>
                  <Input
                    id="cloth_cost"
                    type="number"
                    step="0.01"
                    placeholder="e.g., 25.50"
                    value={formData.cloth_cost_override || ''}
                    onChange={(e) => handleInputChange('cloth_cost_override', parseFloat(e.target.value) || undefined)}
                    className="text-foreground bg-input border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stitching_cost" className="text-sm text-foreground">Stitching Cost per Unit (₹)</Label>
                  <Input
                    id="stitching_cost"
                    type="number"
                    step="0.01"
                    placeholder="e.g., 15.00"
                    value={formData.stitching_cost_override || ''}
                    onChange={(e) => handleInputChange('stitching_cost_override', parseFloat(e.target.value) || undefined)}
                    className="text-foreground bg-input border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="transport_cost" className="text-sm text-foreground">Transport Cost per Unit (₹)</Label>
                  <Input
                    id="transport_cost"
                    type="number"
                    step="0.01"
                    placeholder="e.g., 8.00"
                    value={formData.transport_cost_override || ''}
                    onChange={(e) => handleInputChange('transport_cost_override', parseFloat(e.target.value) || undefined)}
                    className="text-foreground bg-input border-border"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading || !isConnected || !formData.school_id || !formData.expected_students}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="mr-2 h-4 w-4" />
                    Get AI Recommendation
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results Display */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              AI Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!decisionResult ? (
              <div className="text-center py-12 text-muted-foreground">
                <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-foreground">Submit your parameters to get AI-powered recommendations</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Risk Assessment */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Risk Assessment</h3>
                  <div className="flex items-center gap-2">
                    <Badge variant={getRiskBadgeVariant(decisionResult.riskLevel)}>
                      {decisionResult.riskLabel}
                    </Badge>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Key Metrics</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-border">
                      <div className="text-sm text-blue-600 dark:text-blue-400 font-medium">Profit Margin</div>
                      <div className="text-lg font-bold text-blue-900 dark:text-blue-100">{decisionResult.profitPercent}</div>
                    </div>
                    <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-border">
                      <div className="text-sm text-orange-600 dark:text-orange-400 font-medium">Delivery Risk</div>
                      <div className="text-lg font-bold text-orange-900 dark:text-orange-100">{decisionResult.deliveryRisk}</div>
                    </div>
                  </div>
                </div>

                {/* AI Suggestions */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">AI Suggestions</h3>
                  <div className="space-y-3">
                    {decisionResult.suggestions.map((suggestion: any, index: number) => (
                      <div key={index} className="p-4 bg-muted/50 rounded-lg border border-border">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm flex-1 text-foreground">{suggestion.suggestion}</p>
                          <Badge variant="outline" className="text-xs">
                            {Math.round(suggestion.confidence * 100)}% confidence
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Priority Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">Priority Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-border rounded-lg bg-card">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="font-medium text-sm text-foreground">High Priority</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Review production capacity for peak season orders
              </p>
            </div>
            <div className="p-4 border border-border rounded-lg bg-card">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="font-medium text-sm text-foreground">Medium Priority</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Optimize size distribution based on historical data
              </p>
            </div>
            <div className="p-4 border border-border rounded-lg bg-card">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-medium text-sm text-foreground">Low Priority</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Plan inventory for next academic year
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}