'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FileText, TrendingUp, Users, Calendar, Loader2, AlertTriangle } from 'lucide-react';
import { useUniformAI } from '@/hooks/use-uniform-ai';

export default function HistoricalPage() {
  const { 
    isConnected, 
    isLoading, 
    error, 
    schools,
    historicalData,
    loadSchools,
    loadHistoricalData,
    clearError 
  } = useUniformAI();

  const [selectedSchool, setSelectedSchool] = useState<string>('');

  useEffect(() => {
    loadSchools();
  }, []);

  useEffect(() => {
    if (selectedSchool) {
      loadHistoricalData(selectedSchool);
    }
  }, [selectedSchool]);

  // Mock data for demonstration when no real data is available
  const mockHistoricalData = [
    { academic_year: '2021', total_students: 420, total_orders: 8, profit_margin: 18.5 },
    { academic_year: '2022', total_students: 510, total_orders: 12, profit_margin: 22.3 },
    { academic_year: '2023', total_students: 640, total_orders: 15, profit_margin: 25.1 },
    { academic_year: '2024', total_students: 780, total_orders: 18, profit_margin: 23.8 },
  ];

  const displayData = historicalData.length > 0 ? historicalData : mockHistoricalData;

  // Calculate trends
  const calculateTrend = (data: any[], field: string) => {
    if (data.length < 2) return 0;
    const latest = data[data.length - 1][field];
    const previous = data[data.length - 2][field];
    return ((latest - previous) / previous * 100).toFixed(1);
  };

  const studentTrend = calculateTrend(displayData, 'total_students');
  const orderTrend = calculateTrend(displayData, 'total_orders');
  const profitTrend = calculateTrend(displayData, 'profit_margin');

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <FileText className="h-8 w-8 text-blue-600" />
            Historical Data Analysis
          </h1>
          <p className="text-muted-foreground mt-1">Analyze trends and patterns from past academic years.</p>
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
          <CardTitle>Select School</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Select value={selectedSchool} onValueChange={setSelectedSchool}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Choose a school to analyze" />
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
          {/* Trend Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Student Growth</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {displayData[displayData.length - 1]?.total_students || 0}
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingUp className={`h-3 w-3 ${parseFloat(studentTrend) >= 0 ? 'text-green-600' : 'text-red-600'}`} />
                  <span className={parseFloat(studentTrend) >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {studentTrend}% from last year
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Order Volume</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {displayData[displayData.length - 1]?.total_orders || 0}
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingUp className={`h-3 w-3 ${parseFloat(orderTrend) >= 0 ? 'text-green-600' : 'text-red-600'}`} />
                  <span className={parseFloat(orderTrend) >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {orderTrend}% from last year
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {displayData[displayData.length - 1]?.profit_margin?.toFixed(1) || 0}%
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingUp className={`h-3 w-3 ${parseFloat(profitTrend) >= 0 ? 'text-green-600' : 'text-red-600'}`} />
                  <span className={parseFloat(profitTrend) >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {profitTrend}% from last year
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Historical Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Student Enrollment Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Student Enrollment Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={displayData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="academic_year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="total_students" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="Students"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Order Volume Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Order Volume Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={displayData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="academic_year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total_orders" fill="#10b981" name="Orders" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Profit Margin Trend */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Profit Margin Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={displayData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="academic_year" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}%`, 'Profit Margin']} />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="profit_margin" 
                      stroke="#f59e0b" 
                      strokeWidth={2}
                      name="Profit Margin (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Historical Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-900 mb-2">Growth Pattern</h4>
                  <p className="text-sm text-blue-700">
                    Consistent year-over-year growth in student enrollment indicates strong school reputation and expansion.
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-medium text-green-900 mb-2">Profit Optimization</h4>
                  <p className="text-sm text-green-700">
                    Profit margins have stabilized around 23-25%, showing effective cost management and pricing strategy.
                  </p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h4 className="font-medium text-yellow-900 mb-2">Seasonal Patterns</h4>
                  <p className="text-sm text-yellow-700">
                    Order volumes typically peak in March-May for the upcoming academic year. Plan production accordingly.
                  </p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <h4 className="font-medium text-purple-900 mb-2">Capacity Planning</h4>
                  <p className="text-sm text-purple-700">
                    Based on growth trends, expect 15-20% increase in demand for the next academic year.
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