'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { useUniformAI } from '@/hooks/use-uniform-ai';

export default function VerifyPage() {
  const { 
    isConnected, 
    isLoading, 
    error, 
    dashboardStats, 
    schools,
    loadDashboardStats,
    loadSchools,
    checkConnection 
  } = useUniformAI();

  const [manualTest, setManualTest] = useState<any>(null);
  const [testLoading, setTestLoading] = useState(false);

  useEffect(() => {
    checkConnection();
    loadDashboardStats();
    loadSchools();
  }, []);

  const runManualTest = async () => {
    setTestLoading(true);
    try {
      const response = await fetch('http://localhost:8000/dashboard-stats');
      const data = await response.json();
      setManualTest(data);
    } catch (err) {
      setManualTest({ error: err instanceof Error ? err.message : 'Unknown error' });
    }
    setTestLoading(false);
  };

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold">Integration Verification</h1>
      
      {/* Connection Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isConnected ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-red-600" />
            )}
            Backend Connection Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className={`font-medium ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
            {isConnected ? '✅ Connected' : '❌ Disconnected'}
          </p>
          {error && <p className="text-red-600 text-sm mt-2">Error: {error}</p>}
        </CardContent>
      </Card>

      {/* Dashboard Stats via Hook */}
      <Card>
        <CardHeader>
          <CardTitle>Dashboard Stats (via React Hook)</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Loading...</span>
            </div>
          ) : dashboardStats ? (
            <div className="space-y-2">
              <p><strong>Total Schools:</strong> {dashboardStats.total_schools}</p>
              <p><strong>Total Students:</strong> {dashboardStats.total_students.toLocaleString()}</p>
              <p><strong>Total Orders:</strong> {dashboardStats.total_orders}</p>
              <p><strong>Expected Profit:</strong> ₹{(dashboardStats.expected_profit / 100000).toFixed(1)}L</p>
            </div>
          ) : (
            <p className="text-yellow-600">No data loaded yet</p>
          )}
        </CardContent>
      </Card>

      {/* Schools Data via Hook */}
      <Card>
        <CardHeader>
          <CardTitle>Schools Data (via React Hook)</CardTitle>
        </CardHeader>
        <CardContent>
          {schools.length > 0 ? (
            <div>
              <p className="mb-2"><strong>Found {schools.length} school records</strong></p>
              <div className="text-sm space-y-1">
                {schools.slice(0, 3).map((school, index) => (
                  <p key={index}>
                    {school.school_name} ({school.school_id}) - {school.total_students.toLocaleString()} students
                  </p>
                ))}
                {schools.length > 3 && <p>... and {schools.length - 3} more</p>}
              </div>
            </div>
          ) : (
            <p className="text-yellow-600">No schools data loaded yet</p>
          )}
        </CardContent>
      </Card>

      {/* Manual API Test */}
      <Card>
        <CardHeader>
          <CardTitle>Manual API Test</CardTitle>
        </CardHeader>
        <CardContent>
          <button 
            onClick={runManualTest}
            disabled={testLoading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {testLoading ? 'Testing...' : 'Test API Directly'}
          </button>
          
          {manualTest && (
            <div className="mt-4">
              <h4 className="font-medium mb-2">Direct API Response:</h4>
              <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
                {JSON.stringify(manualTest, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Integration Status Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Integration Status Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {isConnected ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-red-600" />
              )}
              <span>Backend Connection: {isConnected ? 'Working' : 'Failed'}</span>
            </div>
            
            <div className="flex items-center gap-2">
              {dashboardStats ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              )}
              <span>Dashboard Stats API: {dashboardStats ? 'Working' : 'Not loaded'}</span>
            </div>
            
            <div className="flex items-center gap-2">
              {schools.length > 0 ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              )}
              <span>Schools API: {schools.length > 0 ? 'Working' : 'Not loaded'}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}