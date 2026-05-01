# 🚀 Next.js Frontend Integration Guide

## Files to Copy to Your Frontend Project

### 1. Copy `uniform-ai-service.ts` to `lib/uniform-ai-service.ts`
This is the main API service that handles all backend communication.

### 2. Copy `use-uniform-ai.ts` to `hooks/use-uniform-ai.ts`
This is a React hook that manages the API state and provides easy-to-use functions.

### 3. Copy `uniform-decision-form.tsx` to `components/uniform-decision-form.tsx`
This is a complete form component with Tailwind CSS styling.

## Quick Integration Steps

### Step 1: Copy Files
```bash
# Navigate to your frontend project
cd "D:\CHAINAIM3003\mcp-servers\uniform-pro-ai-dashboard"

# Create directories if they don't exist
mkdir lib hooks -Force

# Copy the files (adjust paths as needed)
# You'll need to manually copy the content from the generated files
```

### Step 2: Update Your Page/Component
Add the form to any page (e.g., `app/page.tsx` or `pages/index.tsx`):

```tsx
import UniformDecisionForm from '../components/uniform-decision-form';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          Uniform AI Dashboard
        </h1>
        <UniformDecisionForm />
      </div>
    </div>
  );
}
```

### Step 3: Install Dependencies (if needed)
```bash
npm install
# or
yarn install
```

### Step 4: Start Your Development Server
```bash
npm run dev
# or
yarn dev
```

## Backend Status
✅ **Backend is running on:** `http://localhost:8000`

## Features Included

- ✅ **Real-time backend connection status**
- ✅ **Complete form with validation**
- ✅ **TypeScript support**
- ✅ **Tailwind CSS styling**
- ✅ **Error handling**
- ✅ **Loading states**
- ✅ **Formatted results display**
- ✅ **AI suggestions with confidence scores**

## API Endpoints

- **Health Check:** `GET http://localhost:8000/`
- **Decision Support:** `POST http://localhost:8000/decision-support`

## Example API Usage

```typescript
import UniformAIService from '../lib/uniform-ai-service';

// Test connection
const testConnection = async () => {
  const result = await UniformAIService.checkHealth();
  console.log('Backend status:', result);
};

// Submit decision request
const submitForm = async (formData) => {
  const result = await UniformAIService.getDecisionSupport(formData);
  const formatted = UniformAIService.formatDecisionResult(result);
  console.log('Decision result:', formatted);
};
```

## Troubleshooting

1. **Backend Connection Issues:**
   - Ensure backend server is running on port 8000
   - Check browser console for CORS errors

2. **TypeScript Errors:**
   - Make sure all files are in the correct directories
   - Check import paths match your project structure

3. **Styling Issues:**
   - Ensure Tailwind CSS is configured in your project
   - Add custom CSS if needed

## Next Steps

1. Copy the three files to your project
2. Update your main page to include the component
3. Test the integration
4. Customize styling to match your design system

The integration is complete and ready to use! 🎉