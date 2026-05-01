'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000';

export default function IntegrationTest() {
  const [tests, setTests] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runTest = async (name: string, testFn: () => Promise<any>) => {
    const startTime = Date.now();
    try {
      const result = await testFn();
      const duration = Date.now() - startTime;
      return {
        name,
        status: 'success',
        result,
        duration,
        error: null
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      return {
        name,
        status: 'error',
        result: null,
        duration,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  };

  const runAllTests = async () => {
    setIsRunning(true);
    setTests([]);

    const testResults = [];

    // Test 1: Health Check
    testResults.push(await runTest('Health Check', async () => {
      const response = await fetch(`${API_BASE_URL}/`);
      return await response.json();
    }));

    // Test 2: Dashboard Stats
    testResults.push(await runTest('Dashboard Stats', async () => {
      const response = await fetch(`${API_BASE_URL}/dashboard-stats`);
      return await response.json();
    }));

    // Test 3: Schools List
    testResults.push(await runTest('Schools List', async () => {
      const response = await fetch(`${API_BASE_URL}/schools`);
      const data = await response.json();
      return { count: data.data?.length || 0, sample: data.data?.[0] };
    }));

    // Test 4: Historical Data
    testResults.push(await runTest('Historical Data', async () => {
      const response = await fetch(`${API_BASE_URL}/historical-data/SCH001`);
      return await response.json();
    }));

    // Test 5: Forecasts
    testResults.push(await runTest('Forecasts', async () => {
      const response = await fetch(`${API_BASE_URL}/forecasts/SCH001`);
      return await response.json();
    }));

    // Test 6: Decision Support
    testResults.push(await runTest('Decision Support', async () => {
      const response = await fetch(`${API_BASE_URL}/decision-support`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          school_id: "SCH001",
          academic_year: "2026",
          expected_students: 450,
          delivery_deadline_days: 30,
          urgency: "medium"
        })
      });
      return await response.json();
    }));

    setTests(testResults);
    setIsRunning(false);
  };

  useEffect(() => {
    runAllTests();
  }, []);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Integration Test Results</h2>
        <Button onClick={runAllTests} disabled={isRunning}>
          {isRunning ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Running Tests...
            </>
          ) : (
            'Run Tests Again'
          )}
        </Button>
      </div>

      <div className="grid gap-4">
        {tests.map((test, index) => (
          <Card key={index} className={test.status === 'success' ? 'border-green-200' : 'border-red-200'}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                {test.status === 'success' ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                )}
                {test.name}
                <span className="text-sm font-normal text-muted-foreground">
                  ({test.duration}ms)
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {test.status === 'success' ? (
                <div>
                  <p className="text-green-600 mb-2">✅ Test passed</p>
                  <pre className="text-xs bg-gray-100 p-2 rounded overflow-x-auto">
                    {JSON.stringify(test.result, null, 2)}
                  </pre>
                </div>
              ) : (
                <div>
                  <p className="text-red-600 mb-2">❌ Test failed</p>
                  <p className="text-sm text-red-700">{test.error}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {tests.length === 0 && isRunning && (
        <div className="text-center py-8">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Running integration tests...</p>
        </div>
      )}
    </div>
  );
}