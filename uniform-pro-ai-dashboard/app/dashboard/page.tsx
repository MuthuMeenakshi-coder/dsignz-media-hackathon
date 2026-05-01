'use client';

import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, ShoppingCart, IndianRupee, AlertTriangle, CheckCircle } from 'lucide-react';
import { useUniformAI } from '@/hooks/use-uniform-ai';

// Custom Tooltip Component with better contrast
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 border border-gray-600 rounded-lg shadow-xl p-3 text-white">
        <p className="text-white font-medium mb-1">{`${label}`}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-gray-200 text-sm">
            <span className="inline-block w-3 h-3 rounded-full mr-2" style={{ backgroundColor: entry.color }}></span>
            {`${entry.name}: ${entry.value}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Custom Pie Chart Tooltip
const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 border border-gray-600 rounded-lg shadow-xl p-3 text-white">
        <p className="text-white font-medium mb-1">{payload[0].name}</p>
        <p className="text-gray-200 text-sm">{`Value: ${payload[0].value}%`}</p>
      </div>
    );
  }
  return null;
};

const sizeWiseDemandData = [
  { size: 'S', activeDemand: 450, maxCapacity: 800 },
  { size: 'M', activeDemand: 680, maxCapacity: 900 },
  { size: 'L', activeDemand: 520, maxCapacity: 700 },
  { size: 'XL', activeDemand: 280, maxCapacity: 500 },
  { size: '2XL', activeDemand: 180, maxCapacity: 400 },
];

const enrollmentData = [
  { year: '2021', value: 4200 },
  { year: '2022', value: 5100 },
  { year: '2023', value: 6400 },
  { year: '2024 (Proj)', value: 8450 },
];

const profitShareData = [
  { name: "St. Jean's (45%)", value: 45 },
  { name: 'Greenwood High (28%)', value: 28 },
  { name: 'Others (28%)', value: 28 },
];

const productionLoadData = [
  { month: 'FEB', load: 320 },
  { month: 'MAR', load: 410 },
  { month: 'APR', load: 480 },
  { month: 'MAY', load: 520 },
  { month: 'JUN', load: 580 },
  { month: 'JUL', load: 650 },
  { month: 'AUG', load: 620 },
];

const COLORS = ['#3b82f6', '#1f2937', '#6b7280'];

export default function DashboardPage() {
  const { 
    isConnected, 
    isLoading, 
    error, 
    dashboardStats, 
    loadDashboardStats,
    clearError 
  } = useUniformAI();

  useEffect(() => {
    loadDashboardStats();
    
    // Set up auto-refresh every 30 seconds to catch new data
    const interval = setInterval(() => {
      loadDashboardStats();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  // Use real data if available, fallback to mock data
  const stats = dashboardStats || {
    total_schools: 12,
    total_students: 8450,
    total_orders: 15,
    expected_profit: 1240000
  };

  console.log('📊 Dashboard stats in component:', { dashboardStats, stats, isLoading, error });

  const formatCurrency = (amount: number): string => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)}Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`;
    } else if (amount >= 1000) {
      return `₹${(amount / 1000).toFixed(1)}K`;
    }
    return `₹${amount}`;
  };

  const handleExportReport = () => {
    // Create CSV data
    const csvData = [
      ['Metric', 'Value'],
      ['Total Schools', stats.total_schools],
      ['Total Students', stats.total_students],
      ['Total Orders', stats.total_orders],
      ['Expected Profit', `₹${stats.expected_profit}`],
      ['Report Generated', new Date().toLocaleString()]
    ];

    // Convert to CSV string
    const csvContent = csvData.map(row => row.join(',')).join('\n');
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uniform-dashboard-report-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleForceRefresh = async () => {
    console.log('🔄 Force refreshing dashboard data...');
    await loadDashboardStats();
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Vendor Executive Dashboard</h1>
          <p className="text-muted-foreground mt-1">Real-time demand and production intelligence.</p>
        </div>
        <div className="flex items-center gap-4">
          <Button 
            onClick={handleForceRefresh} 
            variant="outline"
            disabled={isLoading}
          >
            🔄 {isLoading ? 'Refreshing...' : 'Refresh Data'}
          </Button>
          <Button onClick={handleExportReport} className="bg-primary hover:bg-primary/90 text-white">
            📊 Export Report
          </Button>
          <div className="flex items-center gap-2">
            {isConnected ? (
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm">Backend Connected</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-sm">Backend Disconnected</span>
              </div>
            )}
          </div>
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

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Schools</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? '...' : stats.total_schools}
            </div>
            <p className="text-xs text-muted-foreground">
              Active partnerships
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? '...' : stats.total_students.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Enrolled this year
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? '...' : stats.total_orders}
            </div>
            <p className="text-xs text-muted-foreground">
              Active orders
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expected Profit</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? '...' : formatCurrency(stats.expected_profit)}
            </div>
            <p className="text-xs text-muted-foreground">
              This academic year
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Size-wise Demand Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Size-wise Demand Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sizeWiseDemandData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="size" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="activeDemand" fill="#3b82f6" name="Active Demand" />
                <Bar dataKey="maxCapacity" fill="#e5e7eb" name="Max Capacity" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Student Enrollment Growth */}
        <Card>
          <CardHeader>
            <CardTitle>Student Enrollment Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={enrollmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Profit Share by School */}
        <Card>
          <CardHeader>
            <CardTitle>Profit Share by School</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={profitShareData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ value }) => `${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {profitShareData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Production Load Forecast */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Production Load Forecast
              <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">HIGH WARNING</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productionLoadData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="load" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            AI Insights & Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900">Peak Season Alert</h4>
              <p className="text-sm text-blue-700 mt-1">
                June-August shows 85% capacity utilization. Consider scaling production or adjusting delivery timelines.
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-900">Optimization Opportunity</h4>
              <p className="text-sm text-green-700 mt-1">
                Size M and L show highest demand. Focus inventory and production planning on these sizes.
              </p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <h4 className="font-medium text-yellow-900">Growth Projection</h4>
              <p className="text-sm text-yellow-700 mt-1">
                32% YoY growth expected. Plan for additional capacity or vendor partnerships.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}