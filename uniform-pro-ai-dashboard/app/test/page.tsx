import IntegrationTest from '@/components/integration-test';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-8">Integration Test Page</h1>
        <IntegrationTest />
      </div>
    </div>
  );
}