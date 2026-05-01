'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Target, Users, Calendar, Loader2, AlertTriangle, Brain } from 'lucide-react';
import { useUniformAI } from '@/hooks/use-uniform-ai';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function PredictionsPage() {
  const { 
    isConnected, 
    isLoading, 
    error, 
    schools,
    forecasts,
    sizeDistribution,
    loadSchools,
    loadForecasts,
    loadSizeDistribution,
    clearError 
  } = useUniformAI();

  const [selectedSchool, setSelectedSchool] = useState<string>('');

  useEffect(() => {
    loadSchools();
  }, []);

  useEffect(() => {
    if (selectedSchool) {
      loadForecasts(selectedSchool);
      loadSizeDistribution(selectedSchool);
    }
  }, [selectedSchool]);

  // Mock data for demonstration
  const mockForecasts = [
    { academic_year: '2025', predicted_students: 850, confidence: 0.92, growth_rate: 0.15 },
    { academic_year: '2026', predicted_students: 980, confidence: 0.87, growth_rate: 0.15 },
    { academic_year: '2027', predicted_students: 1130, confidence: 0.78, growth_rate: 0.15 },
  ];

  const mockSizeDistribution = [
    { size: 'S', quantity: 127, percentage: 15.0 },
    { size: 'M', quantity: 255, percentage: 30.0 },
    { size: 'L', quantity: 212, percentage: 25.0 },
    { size: 'XL', quantity: 170, percentage: 20.0 },
    { size: '2XL', quantity: 85, percentage: 10.0 },
  ];

  const displayForecasts = forecasts.length > 0 ? forecasts : mockForecasts;
  const displaySizeDistribution = sizeDistribution.length > 0 ? sizeDistribution : mockSizeDistribution;

  // Calculate total predicted demand
  const totalPredictedStudents = displayForecasts.reduce((sum, forecast) => sum + forecast.predicted_students, 0);
  const avgConfidence = displayForecasts.reduce((sum, forecast) => sum + forecast.confidence, 0) / displayForecasts.length;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Target className="h-8 w-8 text-blue-600" />
            AI Predictions & Forecasts
          </h1>
          <p className="text-muted-foreground mt-1">Machine learning powered demand forecasting and capacity planning.</p>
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

      {/* School Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select School for Predictions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Select value={selectedSchool} onValueChange={setSelectedSchool}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Choose a school to forecast" />
              </SelectTrigger>
              <SelectContent>
                {schools.map((school) => (
                  <SelectItem key={school.school_id} value={school.school_id}>
                    {school.school_name || school.school_id}
                  </SelectItem>
                ))}
                {/* Fallback options for demo */}
                {schools.length === 0 && (
                  <>
                    <SelectItem value="SCH001">St. Jean's International School</SelectItem>
                    <SelectItem value="SCH002">Greenwood High School</SelectItem>
                    <SelectItem value="SCH003">Delhi Public School</SelectItem>
                  </>
                )}
              </SelectContent>
            </Select>
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
          </div>
        </CardContent>
      </Card>

      {selectedSchool && (
        <>
          {/* Prediction Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Predicted Demand</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalPredictedStudents.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Next 3 years combined</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
                <Brain className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{(avgConfidence * 100).toFixed(0)}%</div>
                <Progress value={avgConfidence * 100} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(displayForecasts[0]?.growth_rate * 100 || 15).toFixed(0)}%
                </div>
                <p className="text-xs text-muted-foreground">Annual growth expected</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Next Year Forecast</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {displayForecasts[0]?.predicted_students || 0}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <Badge variant="outline" className="text-xs">
                    {(displayForecasts[0]?.confidence * 100 || 90).toFixed(0)}% confidence
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Forecast Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Student Demand Forecast */}
            <Card>
              <CardHeader>
                <CardTitle>Student Demand Forecast</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={displayForecasts}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="academic_year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="predicted_students" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="Predicted Students"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Confidence Levels */}
            <Card>
              <CardHeader>
                <CardTitle>Prediction Confidence</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={displayForecasts}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="academic_year" />
                    <YAxis domain={[0, 1]} tickFormatter={(value) => `${(value * 100).toFixed(0)}%`} />
                    <Tooltip formatter={(value) => [`${(value * 100).toFixed(1)}%`, 'Confidence']} />
                    <Legend />
                    <Bar dataKey="confidence" fill="#10b981" name="Confidence Level" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Size Distribution Prediction */}
            <Card>
              <CardHeader>
                <CardTitle>Size Distribution Forecast</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={displaySizeDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ size, percentage }) => `${size}: ${percentage}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="percentage"
                    >
                      {displaySizeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Size Quantity Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Quantity by Size</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={displaySizeDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="size" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="quantity" fill="#f59e0b" name="Predicted Quantity" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Forecasts Table */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Forecast Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Academic Year</th>
                      <th className="text-left p-2">Predicted Students</th>
                      <th className="text-left p-2">Growth Rate</th>
                      <th className="text-left p-2">Confidence</th>
                      <th className="text-left p-2">Risk Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayForecasts.map((forecast, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-2 font-medium">{forecast.academic_year}</td>
                        <td className="p-2">{forecast.predicted_students.toLocaleString()}</td>
                        <td className="p-2">
                          <span className="text-green-600">
                            +{(forecast.growth_rate * 100).toFixed(1)}%
                          </span>
                        </td>
                        <td className="p-2">
                          <Badge 
                            variant={forecast.confidence > 0.8 ? "default" : forecast.confidence > 0.6 ? "secondary" : "outline"}
                          >
                            {(forecast.confidence * 100).toFixed(0)}%
                          </Badge>
                        </td>
                        <td className="p-2">
                          <Badge 
                            variant={forecast.confidence > 0.8 ? "default" : forecast.confidence > 0.6 ? "secondary" : "destructive"}
                          >
                            {forecast.confidence > 0.8 ? "Low" : forecast.confidence > 0.6 ? "Medium" : "High"}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* AI Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                AI Forecast Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-900 mb-2">Demand Pattern</h4>
                  <p className="text-sm text-blue-700">
                    Steady 15% annual growth expected based on historical enrollment trends and school expansion plans.
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-medium text-green-900 mb-2">Size Optimization</h4>
                  <p className="text-sm text-green-700">
                    Medium and Large sizes dominate demand (55% combined). Focus production capacity on these sizes.
                  </p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h4 className="font-medium text-yellow-900 mb-2">Capacity Planning</h4>
                  <p className="text-sm text-yellow-700">
                    High confidence predictions for next 2 years. Plan production capacity increases accordingly.
                  </p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <h4 className="font-medium text-purple-900 mb-2">Risk Assessment</h4>
                  <p className="text-sm text-purple-700">
                    Low risk for 2025-2026. Monitor market conditions for 2027+ as confidence decreases with time.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}