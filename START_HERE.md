# 🚀 Quick Start Guide

## Starting the Application

### Option 1: Automated Startup (Recommended)

**Double-click** the startup script:
```
start_app.ps1
```

Or run from PowerShell:
```powershell
.\start_app.ps1
```

This will:
- ✅ Clean up any existing processes on ports 8000 and 3000
- ✅ Start the backend server in a new window
- ✅ Start the frontend server in a new window
- ✅ Show you the URLs to access the application

---

### Option 2: Manual Startup

**Terminal 1 - Backend:**
```powershell
cd backend
python -m uvicorn src.main:app --reload
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm start
```

---

## Accessing the Application

Once started, open your browser:

| Service | URL | Description |
|---------|-----|-------------|
| 🎨 **Dashboard** | http://localhost:3000 | Main application UI |
| 📊 **Upload Images** | http://localhost:3000/viewer | Upload sonography images |
| 📝 **Generate Reports** | http://localhost:3000/reports | Create medical reports |
| 💬 **Chat** | http://localhost:3000/chat | Chat interface |
| 🔌 **API** | http://localhost:8000 | Backend API endpoint |
| 📚 **API Docs** | http://localhost:8000/docs | Interactive API documentation |

---

## Troubleshooting

### "Port is already in use"

Run this to kill processes:
```powershell
# For port 8000 (Backend)
$p = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -First 1
if ($p) { Stop-Process -Id $p -Force }

# For port 3000 (Frontend)
$p = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -First 1
if ($p) { Stop-Process -Id $p -Force }
```

### "Module not found" errors

**Backend:**
```powershell
cd backend
pip install -r requirements.txt
```

**Frontend:**
```powershell
cd frontend
npm install
```

### Backend won't start

1. Make sure you're in the `backend` directory
2. Check Python version: `python --version` (should be 3.8+)
3. Try reinstalling dependencies: `pip install -r requirements.txt`

### Frontend won't compile

1. Make sure you're in the `frontend` directory
2. Delete `node_modules` and reinstall:
   ```powershell
   Remove-Item -Recurse -Force node_modules
   npm install
   ```

---

## First Time Setup

If this is your first time running the application:

1. **Install Backend Dependencies:**
   ```powershell
   cd backend
   pip install -r requirements.txt
   ```

2. **Install Frontend Dependencies:**
   ```powershell
   cd frontend
   npm install
   ```

3. **Run the Startup Script:**
   ```powershell
   .\start_app.ps1
   ```

---

## Features Available

✅ **Dashboard** - View all reports and statistics  
✅ **Image Upload** - Upload sonography images for analysis  
✅ **Report Generator** - Create and manage medical reports  
✅ **Chat Interface** - Interactive chat (placeholder)  
✅ **API Documentation** - Swagger UI for API testing  

---

## Need Help?

Check these files:
- `GETTING_STARTED.md` - Detailed setup instructions
- `TROUBLESHOOTING.md` - Common issues and solutions
- `API_KEYS_SETUP.md` - Optional AI integration
- `END_TO_END_TEST_REPORT.md` - Test results and verification

---

## Stopping the Application

To stop the servers:
- Close the PowerShell windows
- Or press `Ctrl+C` in each terminal

---

**Enjoy using the Sonography Dashboard! 🎉**
