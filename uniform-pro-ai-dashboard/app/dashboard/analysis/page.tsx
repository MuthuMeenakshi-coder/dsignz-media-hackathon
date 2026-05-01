'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, BarChart3, PieChart, Activity } from 'lucide-react';

const performanceData = [
  { month: 'Jan', orders: 120, revenue: 540000, profit: 108000 },
  { month: 'Feb', orders: 150, revenue: 675000, profit: 135000 },
  { month: 'Mar', orders: 180, revenue: 810000, profit: 162000 },
  { month: 'Apr', orders: 220, revenue: 990000, profit: 198000 },
  { month: 'May', orders: 280, revenue: 1260000, profit: 252000 },
  { month: 'Jun', orders: 350, revenue: 1575000, profit: 315000 },
];

const schoolPerformanceData = [
  { school: 'Green Valley', satisfaction: 95, onTime: 98, quality: 96 },
  { school: 'Sunrise Mat.', satisfaction: 92, onTime: 94, quality: 93 },
  { school: "St. Mary's", satisfaction: 88, onTime: 91, quality: 89 },
  { school: 'Little Flower', satisfaction: 94, onTime: 96, quality: 95 },
  { school: 'National Model', satisfaction: 90, onTime: 88, quality: 92 },
];

const seasonalityData = [
  { month: 'Jan', demand: 20 },
  { month: 'Feb', demand: 25 },
  { month: 'Mar', demand: 85 },
  { month: 'Apr', demand: 95 },
  { month: 'May', demand: 100 },
  { month: 'Jun', demand: 75 },
  { month: 'Jul', demand: 30 },
  { month: 'Aug', demand: 15 },
  { month: 'Sep', demand: 10 },
  { month: 'Oct', demand: 15 },
  { month: 'Nov', demand: 20 },
  { month: 'Dec', demand: 25 },
];

export default function AnalysisPage() {
  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            Advanced Analytics
          </h1>
          <p className="text-muted-foreground mt-1">Deep dive into performance metrics and business insights.</p>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹4,500</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">
              +3% from last quarter
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On-Time Delivery</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">
              +1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">20%</div>
            <p className="text-xs text-muted-foreground">
              Stable from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value, name) => {
                  if (name === 'revenue' || name === 'profit') {
                    return [`₹${(value / 1000).toFixed(0)}K`, name];
                  }
                  return [value, name];
                }} />
                <Legend />
                <Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} name="Orders" />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Revenue" />
                <Line type="monotone" dataKey="profit" stroke="#f59e0b" strokeWidth={2} name="Profit" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* School Performance Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>School Performance Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={schoolPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="school" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="satisfaction" fill="#3b82f6" name="Satisfaction %" />
                <Bar dataKey="onTime" fill="#10b981" name="On-Time %" />
                <Bar dataKey="quality" fill="#f59e0b" name="Quality %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Seasonal Demand Pattern */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Seasonal Demand Pattern</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={seasonalityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="demand" fill="#8b5cf6" name="Demand Index" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Key Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-2">Peak Season Strategy</h4>
              <p className="text-sm text-blue-700">
                March-May shows 90% of annual demand. Consider increasing production capacity by 40% during this period.
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-900 mb-2">Top Performer</h4>
              <p className="text-sm text-green-700">
                Green Valley Public School shows highest satisfaction (95%) and on-time delivery (98%). Use as benchmark.
              </p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <h4 className="font-medium text-yellow-900 mb-2">Revenue Growth</h4>
              <p className="text-sm text-yellow-700">
                Monthly revenue growth of 15% indicates strong market expansion. Consider scaling operations.
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="font-medium text-purple-900 mb-2">Quality Consistency</h4>
              <p className="text-sm text-purple-700">
                Quality scores remain above 89% across all schools. Maintain current quality control processes.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}