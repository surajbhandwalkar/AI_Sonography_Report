# 🚀 Sonography Dashboard - Quick Start Guide

## 📦 What is This Project?

A full-stack web application for uploading sonography (ultrasound) images and getting AI-powered medical analysis + report generation.

---

## ⚡ Quick Setup (5 Minutes)

### **Step 1: Install Dependencies**

```powershell
# Backend
cd backend
pip install -r requirements.txt

# Frontend (new terminal)
cd frontend
npm install
```

### **Step 2: Add API Key (Optional)**

Create `backend/.env` file:
```env
GOOGLE_API_KEY=your-gemini-api-key-here
```

Get FREE Gemini API key: https://aistudio.google.com/app/apikey

### **Step 3: Run Servers**

```powershell
# Terminal 1 - Backend
cd backend
python -m uvicorn src.main:app --reload

# Terminal 2 - Frontend
cd frontend
npm start
```

### **Step 4: Open Application**

Browser will auto-open to: **http://localhost:3000**

---

## 🎯 How It Works - Simple Flow

```
User Uploads Image
       ↓
Frontend Sends to Backend API
       ↓
Backend Calls AI (Gemini/Claude/GPT-4)
       ↓
AI Analyzes Image & Returns Medical Report
       ↓
Frontend Displays Results
```

---

## 📁 Project Structure (Simplified)

```
backend/
  ├── src/main.py                    # Start here - FastAPI app
  ├── src/api/routes/
  │   ├── sonography.py              # Upload image endpoint
  │   └── reports.py                 # Report endpoints
  ├── src/services/
  │   ├── ai_agent.py                # AI magic happens here
  │   └── report_generator.py        # Creates reports
  └── requirements.txt               # Python packages

frontend/
  ├── src/App.tsx                    # React app entry
  ├── src/components/
  │   ├── Dashboard.tsx              # Home page
  │   ├── SonographyViewer.tsx       # Upload page
  │   └── ReportGenerator.tsx        # Report form
  └── package.json                   # Node packages
```

---

## 🔑 Key Files Explained

### **Backend**

| File | Purpose | Lines |
|------|---------|-------|
| `main.py` | FastAPI app setup, CORS, routes | 67 |
| `ai_agent.py` | Multi-AI provider fallback system | 452 |
| `report_generator.py` | Report CRUD operations | 134 |
| `sonography.py` | Image upload API endpoint | 71 |
| `reports.py` | Report API endpoints | 82 |
| `schemas.py` | Data models (Pydantic) | 42 |

### **Frontend**

| File | Purpose |
|------|---------|
| `App.tsx` | Main app with routing |
| `Dashboard.tsx` | Home page with stats & table |
| `SonographyViewer.tsx` | Upload image with preview |
| `ReportGenerator.tsx` | Form to create reports |
| `api.ts` | API calls to backend |

---

## 🌐 API Endpoints

### **Upload Image**
```
POST /api/sonography/upload
Body: FormData with 'file'
Returns: {analysis_id, filename, findings, ...}
```

### **Get All Analyses**
```
GET /api/sonography/analyses
Returns: {count, analyses: [...]}
```

### **Generate Report**
```
POST /api/reports/generate
Body: {patient_id, content, findings}
Returns: {id, patient_id, content, created_at, ...}
```

### **Get All Reports**
```
GET /api/reports/
Returns: {count, reports: [...]}
```

---

## 🤖 AI Provider Priority

The app tries AI providers in this order:

1. **Google Gemini** 🆓 (FREE - Primary)
   - 15 requests/minute
   - 1 million tokens/day
   - Model: `gemini-1.5-flash`

2. **Anthropic Claude** 💰 (Backup)
   - Paid service
   - Model: `claude-3-5-sonnet`

3. **OpenAI GPT-4** 💰 (Backup)
   - Paid service
   - Model: `gpt-4o`

If all fail → Shows helpful error message

---

## 📊 Data Flow Example

### **Uploading an Image**

```
1. User: Select image file
   ↓
2. Frontend: Validate file type
   ↓
3. Frontend: Send POST /api/sonography/upload
   ↓
4. Backend: Receive file
   ↓
5. Backend: Try Google Gemini
   ├─ Success? → Return analysis
   └─ Failed? → Try Claude → Try GPT-4
   ↓
6. Backend: Store analysis in memory
   ↓
7. Backend: Return JSON response
   ↓
8. Frontend: Display results to user
```

---

## 💾 Example Data Included

### **3 Pre-loaded Reports:**
- Abdominal Ultrasound (Liver examination)
- Obstetric Ultrasound (22-week fetal scan)
- Thyroid Ultrasound (Nodule evaluation)

### **3 Pre-loaded Image Analyses:**
- Liver ultrasound analysis
- Kidney scan analysis
- Fetal scan analysis

You can see these immediately when you open the app!

---

## 🛠️ Common Commands

```powershell
# Check backend is running
curl http://localhost:8000/api/health

# Check Python version
python --version

# Install single package
pip install package-name

# Check installed packages
pip list

# Frontend - install package
npm install package-name

# Frontend - clear cache
npm cache clean --force
```

---

## 🐛 Troubleshooting

### **Backend Error: "Module not found"**
```powershell
pip install -r requirements.txt
```

### **Frontend Error: "Cannot find module"**
```powershell
npm install
```

### **AI Analysis Returns Error**
1. Check `.env` file exists in `backend/` folder
2. Verify API key is valid
3. Check API quota/billing

### **CORS Error in Browser**
- Make sure backend is running on port 8000
- Check CORS middleware in `main.py`

### **Port Already in Use**
```powershell
# Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Or use different port
uvicorn src.main:app --port 8001
```

---

## 📚 Learn More

- **Full Documentation**: See `PROJECT_DOCUMENTATION.md`
- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **React Docs**: https://react.dev/
- **Gemini API**: https://ai.google.dev/

---

## 🎓 Code Examples

### **How to Add New API Endpoint**

```python
# In backend/src/api/routes/sonography.py

@router.get("/test")
async def test_endpoint():
    """Test endpoint"""
    return {"message": "Hello from API!"}
```

### **How to Call API from Frontend**

```typescript
// In frontend/src/services/api.ts

export const testApi = async () => {
  const response = await apiClient.get('/sonography/test');
  return response.data;
};
```

### **How to Add New React Page**

```typescript
// 1. Create component in frontend/src/components/MyPage.tsx
import React from 'react';

function MyPage() {
  return <h1>My New Page</h1>;
}

export default MyPage;

// 2. Add route in App.tsx
import MyPage from './components/MyPage';

<Route path="/mypage" element={<MyPage />} />

// 3. Add nav link
<Link to="/mypage" className="nav-link">My Page</Link>
```

---

## 🎯 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts and opens browser
- [ ] Dashboard shows 3 example reports
- [ ] Can navigate to all pages
- [ ] Can upload an image (even without AI)
- [ ] Can generate a report
- [ ] Chat interface responds
- [ ] Examples page shows data

---

## 📞 Support

If you get stuck:
1. Check error messages in terminal
2. Read `PROJECT_DOCUMENTATION.md` for details
3. Check browser console (F12) for frontend errors
4. Verify all dependencies installed

---

**Quick Commands Reference:**

```powershell
# Start backend
cd backend; python -m uvicorn src.main:app --reload

# Start frontend
cd frontend; npm start

# Install backend deps
cd backend; pip install -r requirements.txt

# Install frontend deps
cd frontend; npm install

# Test backend import
cd backend; python -c "from src.main import app; print('OK')"
```

---

**Last Updated:** October 28, 2025
**Version:** 1.0.0
