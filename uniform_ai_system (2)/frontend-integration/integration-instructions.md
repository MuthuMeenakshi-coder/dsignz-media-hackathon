# Frontend Integration Instructions

## 🚀 Quick Setup Guide

### Step 1: Copy Files to Your Frontend Project

1. **Copy `api-service.js`** to your frontend project:
   - Location: `src/services/` or `src/api/`
   - This handles all backend communication

2. **Copy `react-integration-example.jsx`** to your components:
   - Location: `src/components/`
   - Use as reference or replace your existing form

3. **Copy `styles.css`** to your stylesheets:
   - Location: `src/styles/` or merge with existing CSS
   - Provides complete styling for the integration

### Step 2: Update Your Existing Components

If you have existing components, update them to use the new API service:

```javascript
// In your existing component
import UniformAIService from '../services/api-service';

// Replace your existing API calls with:
const handleSubmit = async (formData) => {
  const result = await UniformAIService.getDecisionSupport(formData);
  const formatted = UniformAIService.formatDecisionResult(result);
  
  if (formatted.error) {
    setError(formatted.message);
  } else {
    setDecisionResult(formatted);
  }
};
```

### Step 3: Backend Server Status

✅ **Backend is running on:** `http://localhost:8000`

The backend server should already be running. If not, start it with:
```bash
cd "D:\CHAINAIM3003\mcp-servers\uniform_ai_system (2)\uniform_ai_system"
python -m uvicorn api.app:app --reload --host 0.0.0.0 --port 8000
```

### Step 4: Test the Integration

1. **Start your frontend development server:**
   ```bash
   cd "D:\CHAINAIM3003\mcp-servers\uniform-pro-ai-dashboard"
   npm start
   # or
   yarn start
   ```

2. **Test the connection:**
   - The status indicator should show "✅ Connected"
   - Submit a test form to verify data flow

### Step 5: API Endpoints Available

- **Health Check:** `GET http://localhost:8000/`
- **Decision Support:** `POST http://localhost:8000/decision-support`

### Example API Request/Response

**Request:**
```json
{
  "school_id": "SCH001",
  "academic_year": "2026",
  "expected_students": 45,
  "delivery_deadline_days": 30,
  "urgency": "medium"
}
```

**Response:**
```json
{
  "decision": "low_risk",
  "profit_percent": 23.45,
  "delivery_risk": 0.15,
  "suggestions": [
    {
      "suggestion": "Consider bulk ordering to reduce costs",
      "confidence": 0.89
    }
  ]
}
```

## 🔧 Troubleshooting

### Backend Connection Issues
- Ensure backend server is running on port 8000
- Check for CORS errors in browser console
- Verify firewall isn't blocking localhost:8000

### Frontend Issues
- Update API base URL if backend runs on different port
- Check browser network tab for failed requests
- Ensure all required form fields are filled

### Common Fixes
1. **CORS Error:** Backend already configured for CORS
2. **Connection Refused:** Start the backend server
3. **404 Error:** Check API endpoint URLs match exactly

## 📝 Customization

### Modify Form Fields
Edit the `formData` state in the React component to match your UI needs.

### Change Styling
Update the CSS classes or use your existing design system.

### Add Validation
Extend the form validation in the `handleSubmit` function.

## 🎯 Next Steps

1. Copy the integration files to your frontend project
2. Update your existing components to use the new API service
3. Test the integration with sample data
4. Customize the UI to match your design requirements

The integration is now complete and ready to use! 🎉