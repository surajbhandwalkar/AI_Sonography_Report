# 🔄 Sonography Dashboard - Visual Workflows

## 📊 Complete Application Workflow (Updated)

```
┌────────────────────────────────────────────────────────────────────┐
│                         APPLICATION START                          │
└────────────────────────────────────────────────────────────────────┘
                                   │
                    ┌──────────────┴──────────────┐
                    │                             │
                    ▼                             ▼
        ┌─────────────────────┐       ┌─────────────────────┐
        │  BACKEND SERVER     │       │  FRONTEND SERVER    │
        │  Port 8000          │       │  Port 3000          │
        │                     │       │                     │
        │  - Load .env        │       │  - Compile React    │
        │  - Init FastAPI     │       │  - Start dev server │
        │  - Google Gemini    │       │  - Open browser     │
        │  - Init services    │       │                     │
        │  - Load examples    │       │                     │
        └─────────────────────┘       └─────────────────────┘
                    │                             │
                    └──────────────┬──────────────┘
                                   │
                                   ▼
                    ┌──────────────────────────┐
                    │   User Opens Browser     │
                    │   http://localhost:3000  │
                    └──────────────────────────┘
                                   │
                                   ▼
                    ┌──────────────────────────┐
                    │    DASHBOARD LOADS       │
                    │  - Show navigation       │
                    │  - Display stats         │
                    │  - Show reports table    │
                    └──────────────────────────┘
                                   │
                    ┌──────────────┴──────────────┐
                    │                             │
        ┌───────────┴───────────┐     ┌──────────┴──────────┐
        │  Single Page Workflow │     │  Generate Report    │
        │  (See below)          │     │  Flow (See below)   │
        └───────────────────────┘     └─────────────────────┘
```

---

## 🏥 NEW SINGLE PAGE WORKFLOW - Patient Info + Image Upload

```
┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 1: USER OPENS SONOGRAPHY VIEWER                              │
└─────────────────────────────────────────────────────────────────────┘

    User navigates to "Sonography Viewer"
                    ↓
    ┌──────────────────────────────────────────────────────────────┐
    │  SonographyViewer Component Renders                          │
    │                                                              │
    │  ┌────────────────────────────────────────────────────┐     │
    │  │  📋 PATIENT INFORMATION FORM                       │     │
    │  │  ┌────────────┬────────────┬─────┬────────┐       │     │
    │  │  │ Patient ID │ Name       │ Age │ Gender │       │     │
    │  │  ├────────────┼────────────┼─────┼────────┤       │     │
    │  │  │ Date       │ Physician  │Organ│ View   │       │     │
    │  │  └────────────┴────────────┴─────┴────────┘       │     │
    │  └────────────────────────────────────────────────────┘     │
    │                                                              │
    │  ┌────────────────────────────────────────────────────┐     │
    │  │  📸 IMAGE UPLOAD SECTION                           │     │
    │  │  [Choose File]  [Image Preview Area]               │     │
    │  └────────────────────────────────────────────────────┘     │
    │                                                              │
    │  [🚀 Upload & Generate Report]  [🔄 Reset All]              │
    └──────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 2: USER FILLS PATIENT INFORMATION                            │
└─────────────────────────────────────────────────────────────────────┘

    ┌──────────────────────────────────────┐
    │  User Enters Patient Details         │
    │  ✓ Patient ID: P12345                │
    │  ✓ Name: John Doe                    │
    │  ✓ Age: 45                           │
    │  ✓ Gender: Male (dropdown)           │
    │  ✓ Date: 2025-10-28 (auto-filled)   │
    │  ✓ Physician: Dr. Smith              │
    │  ✓ Organ: Right Kidney               │
    │  ✓ View: Sagittal view               │
    └──────────────────────────────────────┘
                    ↓
    Data stored in React state:
    patientInfo = {
        patientId: 'P12345',
        patientName: 'John Doe',
        age: '45',
        gender: 'Male',
        dateOfScan: '2025-10-28',
        referringPhysician: 'Dr. Smith',
        organ: 'Right Kidney',
        view: 'Sagittal view'
    }

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 3: IMAGE UPLOAD & PREVIEW                                    │
└─────────────────────────────────────────────────────────────────────┘

    User clicks "Choose File"
                    ↓
    ┌──────────────────────────────────────┐
    │  File Selection Dialog Opens         │
    └──────────────────────────────────────┘
                    ↓
    User selects ultrasound image
                    ↓
    ┌──────────────────────────────────────┐
    │  handleFileSelect() triggered        │
    │  - Validate file type                │
    │  - Create FileReader                 │
    │  - Generate preview                  │
    │  - Set selectedFile state            │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Image Preview Displayed             │
    │  ┌────────────────────────────┐      │
    │  │   [Ultrasound Image]       │      │
    │  │    Preview shown           │      │
    │  └────────────────────────────┘      │
    └──────────────────────────────────────┘
                    ↓
    "Upload & Generate Report" button ENABLED

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 4: UPLOAD & AI ANALYSIS                                      │
└─────────────────────────────────────────────────────────────────────┘

    User clicks "🚀 Upload & Generate Report"
                    ↓
    ┌──────────────────────────────────────┐
    │  handleUpload() triggered            │
    │  - setUploading(true)                │
    │  - Show "⏳ Analyzing..." on button  │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Create FormData                     │
    │  formData.append('file', imageFile)  │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  POST /api/sonography/upload         │
    │  - Send image to backend             │
    │  - Wait for response                 │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  BACKEND: sonography.py              │
    │  - Save uploaded file                │
    │  - Call ai_agent.analyze_image()     │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  AI AGENT: Google Gemini 2.5 Flash   │
    │  - Load image with PIL               │
    │  - Send to Gemini API                │
    │  - Analyze medical content           │
    │  - Generate detailed findings        │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Return Analysis Result              │
    │  {                                   │
    │    analysis_id: "abc123",            │
    │    filename: "ultrasound.jpg",       │
    │    status: "completed",              │
    │    findings: "Detailed report..."    │
    │  }                                   │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Frontend receives response          │
    │  - setResult(response)               │
    │  - setUploading(false)               │
    │  - Alert "Success!"                  │
    └──────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 5: AUTOMATIC REPORT GENERATION                               │
└─────────────────────────────────────────────────────────────────────┘

    Result state is set
                    ↓
    ┌──────────────────────────────────────────────────────────────┐
    │  {result && (...)} condition TRUE                            │
    │  - Report section automatically appears                      │
    └──────────────────────────────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────────────────────────────┐
    │  generateReport() function called                            │
    │                                                              │
    │  Combines:                                                   │
    │  1. Patient Info from form                                   │
    │  2. AI Findings from backend                                 │
    │  3. Metadata (analysis ID, timestamp)                        │
    └──────────────────────────────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────────────────────────────┐
    │  FORMATTED REPORT DISPLAYED                                  │
    │  ╔════════════════════════════════════════════════════╗      │
    │  ║     SONOGRAPHY ANALYSIS REPORT                     ║      │
    │  ╚════════════════════════════════════════════════════╝      │
    │                                                              │
    │  📋 PATIENT INFORMATION                                      │
    │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━         │
    │  Patient ID:            P12345                               │
    │  Patient Name:          John Doe                             │
    │  Age:                   45 years                             │
    │  Gender:                Male                                 │
    │  Date of Scan:          2025-10-28                           │
    │  Referring Physician:   Dr. Smith                            │
    │                                                              │
    │  🔬 EXAMINATION DETAILS                                      │
    │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━         │
    │  Organ:                 Right Kidney                         │
    │  View:                  Sagittal view                        │
    │  Analysis ID:           abc123                               │
    │  Image File:            ultrasound.jpg                       │
    │                                                              │
    │  🤖 AI ANALYSIS FINDINGS                                     │
    │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━         │
    │  [Detailed AI-generated findings from Gemini...]             │
    │  - Measurements                                              │
    │  - Observations                                              │
    │  - Abnormalities                                             │
    │  - Recommendations                                           │
    │                                                              │
    │  Report Generated: 10/28/2025 3:45 PM                        │
    │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━         │
    │                                                              │
    │  [📋 Copy Report] [🖨️ Print] [💾 Download]                  │
    └──────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 6: USER ACTIONS ON REPORT                                    │
└─────────────────────────────────────────────────────────────────────┘

    User has 3 options:
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
    ┌─────┐    ┌─────┐    ┌─────────┐
    │COPY │    │PRINT│    │DOWNLOAD │
    └─────┘    └─────┘    └─────────┘
        │           │           │
        ▼           ▼           ▼
    Copy to     Window      Save as
    clipboard   .print()    .txt file

```

---

## 🔧 BACKEND DATA FLOW

```
┌─────────────────────────────────────────────────────────────────────┐
│ BACKEND REQUEST HANDLING                                           │
└─────────────────────────────────────────────────────────────────────┘

POST /api/sonography/upload
        │
        ▼
┌──────────────────────────────────────┐
│  FastAPI Route Handler               │
│  File: routes/sonography.py          │
│  Function: upload_sonography_image() │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Validate Uploaded File              │
│  - Check content_type is image/*     │
│  - Read file bytes                   │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Get AI Agent (Dependency Injection) │
│  ai_agent = get_ai_agent()           │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  AI Agent: process_image()           │
│  File: services/ai_agent.py          │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Generate Analysis ID (UUID)         │
│  analysis_id = str(uuid.uuid4())     │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Call Google Gemini API              │
│  _analyze_with_google()              │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Google Gemini 2.5 Flash             │
│  - Load image with PIL               │
│  - Send medical analysis prompt      │
│  - Generate detailed findings        │
│  - Return structured analysis        │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Store Analysis Result               │
│  self.analyses.append(result)        │
│  (In-memory storage)                 │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Return JSON Response                │
│  {                                   │
│    result: {                         │
│      analysis_id,                    │
│      filename,                       │
│      status: "completed",            │
│      findings: "..."                 │
│    }                                 │
│  }                                   │
└──────────────────────────────────────┘

```

---

## 🤖 AI ANALYSIS WORKFLOW (Google Gemini)

```
┌─────────────────────────────────────────────────────────────────────┐
│ GOOGLE GEMINI 2.5 FLASH ANALYSIS                                   │
└─────────────────────────────────────────────────────────────────────┘

Image bytes received
        ↓
┌──────────────────────────────────────┐
│  Convert to PIL Image                │
│  from PIL import Image               │
│  from io import BytesIO              │
│  img = Image.open(BytesIO(content))  │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Configure Gemini API                │
│  import google.generativeai as genai│
│  genai.configure(api_key=GOOGLE_KEY) │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Load Gemini Model                   │
│  model = genai.GenerativeModel(      │
│      'gemini-2.5-flash'              │
│  )                                   │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Create Medical Analysis Prompt      │
│  """                                 │
│  You are a medical imaging AI        │
│  analyzing a sonography/ultrasound.  │
│                                      │
│  Provide detailed analysis:          │
│  1. Image quality assessment         │
│  2. Anatomical structures visible    │
│  3. Measurements (if applicable)     │
│  4. Abnormalities or findings        │
│  5. Recommendations                  │
│  """                                 │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Send to Gemini API                  │
│  response = model.generate_content(  │
│      [prompt, img]                   │
│  )                                   │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Extract Analysis Text               │
│  findings = response.text            │
└──────────────────────────────────────┘
        ↓
┌──────────────────────────────────────┐
│  Return to Backend                   │
│  return findings                     │
└──────────────────────────────────────┘

```

---

## 📊 DATA STATE MANAGEMENT

```
┌─────────────────────────────────────────────────────────────────────┐
│ REACT STATE FLOW (SonographyViewer Component)                      │
└─────────────────────────────────────────────────────────────────────┘

Component Mount
        ↓
┌──────────────────────────────────────────────────────────────────┐
│  Initialize States                                               │
│  - selectedFile: null                                            │
│  - preview: null                                                 │
│  - uploading: false                                              │
│  - result: null                                                  │
│  - error: null                                                   │
│  - patientInfo: {                                                │
│      patientId: '',                                              │
│      patientName: '',                                            │
│      age: '',                                                    │
│      gender: 'Male',                                             │
│      dateOfScan: today's date,                                   │
│      referringPhysician: '',                                     │
│      organ: '',                                                  │
│      view: ''                                                    │
│    }                                                             │
└──────────────────────────────────────────────────────────────────┘
        ↓
┌──────────────────────────────────────────────────────────────────┐
│  User Interactions Update State                                  │
│                                                                  │
│  Patient Form Changes:                                           │
│  onChange → setPatientInfo({...patientInfo, field: value})      │
│                                                                  │
│  File Selection:                                                 │
│  handleFileSelect → setSelectedFile(file)                        │
│                  → setPreview(dataURL)                           │
│                                                                  │
│  Upload Click:                                                   │
│  handleUpload → setUploading(true)                              │
│               → API call                                         │
│               → setResult(response)                              │
│               → setUploading(false)                              │
│                                                                  │
│  Reset Click:                                                    │
│  handleReset → Clear all states to initial values               │
└──────────────────────────────────────────────────────────────────┘
        ↓
┌──────────────────────────────────────────────────────────────────┐
│  Conditional Rendering Based on State                            │
│                                                                  │
│  {preview && <ImagePreview />}                                   │
│  {error && <ErrorMessage />}                                     │
│  {result && <GeneratedReport />}                                 │
│                                                                  │
│  Button states:                                                  │
│  - Upload disabled when: !selectedFile || uploading              │
│  - Upload text changes: uploading ? "Analyzing..." : "Upload"    │
└──────────────────────────────────────────────────────────────────┘

```

---

## 🗂️ COMPONENT INTERACTION MAP

```
┌─────────────────────────────────────────────────────────────────────┐
│                         APP.TSX (MAIN)                              │
│  ┌───────────────────────────────────────────────────────────┐     │
│  │  React Router                                              │     │
│  │  - Route: /                    → Dashboard                 │     │
│  │  - Route: /sonography          → SonographyViewer          │     │
│  │  - Route: /chat                → ChatInterface             │     │
│  │  - Route: /reports             → ReportGenerator           │     │
│  └───────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────┘
                                │
                ┌───────────────┼───────────────┬─────────────┐
                │               │               │             │
                ▼               ▼               ▼             ▼
        ┌──────────────┐ ┌────────────┐ ┌──────────┐ ┌──────────────┐
        │  Dashboard   │ │ Sonography │ │   Chat   │ │    Report    │
        │              │ │   Viewer   │ │Interface │ │  Generator   │
        └──────────────┘ └────────────┘ └──────────┘ └──────────────┘
                                │
                                │ Uses
                                ▼
                        ┌──────────────┐
                        │  api.ts      │
                        │  (Services)  │
                        └──────────────┘
                                │
                                │ HTTP Calls
                                ▼
                        ┌──────────────┐
                        │   Backend    │
                        │   FastAPI    │
                        └──────────────┘

```

---

## 🔐 ENVIRONMENT & CONFIGURATION FLOW

```
Application Startup
        │
        ├─── BACKEND (.env file)
        │         ↓
        │    ┌────────────────────────────────┐
        │    │  Load Environment Variables    │
        │    │  - GOOGLE_API_KEY (Gemini)     │
        │    │  - AI_MODEL_NAME              │
        │    │  - AI_ENABLED=true            │
        │    │  - DEBUG_MODE                 │
        │    └────────────────────────────────┘
        │         ↓
        │    ┌────────────────────────────────┐
        │    │  Initialize Services           │
        │    │  - AIAgent (lazy load)         │
        │    │  - FHIRService                │
        │    │  - ReportGenerator            │
        │    └────────────────────────────────┘
        │         ↓
        │    ┌────────────────────────────────┐
        │    │  Start FastAPI Server          │
        │    │  uvicorn src.main:app --reload │
        │    │  Port: 8000                    │
        │    └────────────────────────────────┘
        │
        └─── FRONTEND
                  ↓
             ┌────────────────────────────────┐
             │  Load React App                │
             │  npm start                     │
             │  Port: 3000                    │
             └────────────────────────────────┘
                  ↓
             ┌────────────────────────────────┐
             │  Configure Axios               │
             │  baseURL: http://localhost:8000│
             └────────────────────────────────┘

```

---

## 📈 COMPLETE END-TO-END SEQUENCE

```
USER JOURNEY: From Opening App to Getting Medical Report

1. Open Browser → http://localhost:3000
        ↓
2. Dashboard Page Loads (App.tsx → Dashboard.tsx)
        ↓
3. Click "Sonography Viewer" in Navigation
        ↓
4. SonographyViewer Component Renders
        ↓
5. Fill Patient Information Form
   - Patient ID: P12345
   - Name: John Doe  
   - Age: 45
   - Gender: Male
   - Organ: Right Kidney
   - View: Sagittal
        ↓
6. Click "Choose File" → Select ultrasound image
        ↓
7. Image Preview Shows
        ↓
8. Click "🚀 Upload & Generate Report"
        ↓
9. Frontend: uploadImage() → POST /api/sonography/upload
        ↓
10. Backend: sonography.py → ai_agent.process_image()
        ↓
11. AI Agent: _analyze_with_google() → Gemini API
        ↓
12. Gemini 2.5 Flash: Analyzes image → Returns findings
        ↓
13. Backend: Stores result → Returns JSON response
        ↓
14. Frontend: setResult() → Triggers re-render
        ↓
15. generateReport() combines patient info + AI findings
        ↓
16. Professional Report Displayed with:
    - Patient demographics
    - Examination details  
    - AI analysis
    - Actions (Copy/Print/Download)
        ↓
17. User Copies/Prints/Downloads Report
        ↓
18. ✅ COMPLETE!

Total Time: ~5-10 seconds
```

---

## 🎯 KEY DECISION POINTS

```
┌─────────────────────────────────────────────────────────────────────┐
│ CRITICAL CONDITIONAL LOGIC                                          │
└─────────────────────────────────────────────────────────────────────┘

1. FILE VALIDATION
   ┌────────────────────────┐
   │ Is file type image/*?  │
   └────────────────────────┘
        │
        ├─── YES → Continue
        └─── NO  → Show error, block upload

2. UPLOAD BUTTON STATE
   ┌────────────────────────┐
   │ selectedFile exists?   │
   │ NOT uploading?         │
   └────────────────────────┘
        │
        ├─── YES → Enable button (green)
        └─── NO  → Disable button (gray)

3. AI PROVIDER SELECTION
   ┌────────────────────────┐
   │ Google API key exists? │
   └────────────────────────┘
        │
        ├─── YES → Use Gemini 2.5 Flash
        └─── NO  → Return placeholder

4. REPORT GENERATION
   ┌────────────────────────┐
   │ Result data exists?    │
   └────────────────────────┘
        │
        ├─── YES → Show report section
        └─── NO  → Hide report section

5. PATIENT INFO DISPLAY
   ┌────────────────────────┐
   │ Patient field filled?  │
   └────────────────────────┘
        │
        ├─── YES → Show value
        └─── NO  → Show "Not Provided"

```

---

## 🔄 ERROR HANDLING FLOW

```
Error Can Occur At:
        │
        ├─── 1. FILE SELECTION
        │         ↓
        │    Invalid file type
        │         ↓
        │    setError("Please select valid image")
        │
        ├─── 2. UPLOAD REQUEST
        │         ↓
        │    Network error / Backend down
        │         ↓
        │    catch(err) → setError(err.message)
        │
        ├─── 3. BACKEND VALIDATION
        │         ↓
        │    Invalid content type
        │         ↓
        │    HTTPException(400, "Invalid file")
        │
        ├─── 4. AI PROCESSING  
        │         ↓
        │    Gemini API error
        │         ↓
        │    Log error → Return placeholder
        │
        └─── 5. FRONTEND DISPLAY
                  ↓
             Missing data
                  ↓
             Conditional rendering prevents crash

All errors display in red error box above buttons
```

---

## 📝 SUMMARY METRICS

```
WORKFLOW STATISTICS
═══════════════════════════════════════════════════════════════

Component Count:       4 main components
State Variables:       7 per component
API Endpoints:         3 main endpoints
AI Provider:           Google Gemini 2.5 Flash (primary)
Average Response:      3-7 seconds
Success Rate:          High (with proper API key)
Storage:               In-memory (no database)
Max File Size:         10 MB
Supported Formats:     JPG, PNG, GIF, DICOM

USER STEPS TO COMPLETE REPORT:
═══════════════════════════════════════════════════════════════
1. Fill patient info    → 30-60 seconds
2. Select image         → 5 seconds
3. Upload & analyze     → 5-10 seconds
4. Review report        → Variable
5. Copy/print/download  → 2 seconds
                        ─────────────
TOTAL TIME:             ~50-80 seconds

```
           │    │ Return  │    │ Try Provider │
           │    │ Analysis│    │ 3: OpenAI    │
           │    └─────────┘    └──────────────┘
           │         │                 ↓
           │         │         ┌─────────────────┐
           │         │         │ TRY PROVIDER 3  │
           │         │         │ _analyze_with_  │
           │         │         │ openai()        │
           │         │         └─────────────────┘
           │         │                 ↓
           │         │         ┌────────┴────────┐
           │         │         │                 │
           │         │     SUCCESS         ALL FAILED
           │         │         │                 │
           │         │         ↓                 ↓
           │         │    ┌─────────┐    ┌─────────────┐
           │         │    │ Return  │    │ Return      │
           │         │    │ Analysis│    │ Error       │
           │         │    └─────────┘    │ Summary     │
           │         │         │         └─────────────┘
           │         │         │                 │
           └─────────┴─────────┴─────────────────┘
                               ↓

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 6: RESPONSE HANDLING                                         │
└─────────────────────────────────────────────────────────────────────┘

    ┌──────────────────────────────────────┐
    │  Backend Returns JSON Response       │
    │  {                                   │
    │    message: "Success",               │
    │    result: {                         │
    │      analysis_id,                    │
    │      filename,                       │
    │      findings,                       │
    │      ...                             │
    │    }                                 │
    │  }                                   │
    └──────────────────────────────────────┘
                    ↓
              [Network Response]
                    ↓
    ┌──────────────────────────────────────┐
    │  Frontend Receives Response          │
    │  response.data                       │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Update UI State                     │
    │  - Hide loading spinner              │
    │  - setResult(response.data.result)   │
    │  - setMessage(response.data.message) │
    └──────────────────────────────────────┘
                    ↓

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 7: DISPLAY RESULTS                                           │
└─────────────────────────────────────────────────────────────────────┘

    ┌──────────────────────────────────────┐
    │  Render Results on Screen            │
    │  ✅ Success Message                  │
    │  📋 Analysis ID: abc-123             │
    │  📄 Filename: liver_scan.png         │
    │  💾 File Size: 245.32 KB             │
    │  🤖 AI Findings:                     │
    │      [Detailed medical analysis...]  │
    │  🕐 Timestamp: 2025-10-28 14:30:00   │
    └──────────────────────────────────────┘
                    ↓
                  [END]
```

---

## 📝 REPORT GENERATION WORKFLOW

```
┌─────────────────────────────────────────────────────────────────────┐
│ REPORT GENERATION COMPLETE FLOW                                    │
└─────────────────────────────────────────────────────────────────────┘

    User clicks "Report Generator" in navigation
                    ↓
    ┌──────────────────────────────────────┐
    │  ReportGenerator Component Loads     │
    │  - Show empty form                   │
    │  - Patient ID input                  │
    │  - Content textarea                  │
    │  - Findings textarea                 │
    │  - Generate button                   │
    └──────────────────────────────────────┘
                    ↓
    User fills form fields
                    ↓
    ┌──────────────────────────────────────┐
    │  Form Validation (Frontend)          │
    │  - Check patient_id not empty        │
    │  - Check content has min length      │
    │  - Enable/disable submit button      │
    └──────────────────────────────────────┘
                    ↓
    User clicks "Generate Report"
                    ↓
    ┌──────────────────────────────────────┐
    │  Prepare Request Data                │
    │  const data = {                      │
    │    patient_id: formData.patientId,   │
    │    content: formData.content,        │
    │    findings: formData.findings       │
    │  }                                   │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Call generateReport(data)           │
    │  - Set loading state                 │
    │  - Show spinner                      │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Axios POST Request                  │
    │  URL: /api/reports/generate          │
    │  Headers: application/json           │
    │  Body: JSON data                     │
    └──────────────────────────────────────┘
                    ↓
              [Network Request]
                    ↓
    ┌──────────────────────────────────────┐
    │  Backend: reports.py                 │
    │  @router.post("/generate")           │
    │  async def create_report()           │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  ReportGenerator Service             │
    │  async def generate_report()         │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Create Report Object                │
    │  {                                   │
    │    id: uuid.uuid4(),                 │
    │    patient_id: data.patient_id,      │
    │    content: data.content,            │
    │    findings: data.findings,          │
    │    created_at: datetime.now(),       │
    │    status: "completed"               │
    │  }                                   │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Store in Memory                     │
    │  self.reports.append(report)         │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Return Report to API                │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  API Returns JSON Response           │
    │  {                                   │
    │    message: "Report generated",      │
    │    report: {...}                     │
    │  }                                   │
    └──────────────────────────────────────┘
                    ↓
              [Network Response]
                    ↓
    ┌──────────────────────────────────────┐
    │  Frontend Displays Success           │
    │  ✅ Report generated successfully!   │
    │  📋 Report ID: xyz-789               │
    │  👤 Patient: P001                    │
    │  🕐 Created: 2025-10-28 14:45:00     │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Clear Form / Reset                  │
    │  Ready for next report               │
    └──────────────────────────────────────┘
                    ↓
                  [END]
```

---

## 🔍 VIEW REPORTS WORKFLOW

```
    User clicks "Reports" in navigation
                    ↓
    ┌──────────────────────────────────────┐
    │  Dashboard Component Loads           │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  useEffect Hook Triggers             │
    │  Call fetchReports()                 │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  GET /api/reports/                   │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Backend: ReportGenerator            │
    │  async def get_reports()             │
    │  return self.reports                 │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Return All Reports (Array)          │
    │  {                                   │
    │    count: 3,                         │
    │    reports: [                        │
    │      {id, patient_id, content...},   │
    │      {id, patient_id, content...},   │
    │      {id, patient_id, content...}    │
    │    ]                                 │
    │  }                                   │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Frontend Receives Data              │
    │  setReports(response.data.reports)   │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Render Reports Table                │
    │  ┌─────────────────────────────────┐ │
    │  │ ID | Patient | Date | Status   │ │
    │  ├─────────────────────────────────┤ │
    │  │ 1  | P001   | 10/15 | Complete │ │
    │  │ 2  | P002   | 10/15 | Complete │ │
    │  │ 3  | P003   | 10/14 | Complete │ │
    │  └─────────────────────────────────┘ │
    └──────────────────────────────────────┘
                    ↓
                  [END]
```

---

## 💬 CHAT WORKFLOW

```
    User clicks "Chat" in navigation
                    ↓
    ┌──────────────────────────────────────┐
    │  ChatInterface Component Loads       │
    │  - Show message history              │
    │  - Show input box                    │
    └──────────────────────────────────────┘
                    ↓
    User types message and hits Enter
                    ↓
    ┌──────────────────────────────────────┐
    │  Add User Message to State           │
    │  messages.push({                     │
    │    role: 'user',                     │
    │    content: userInput                │
    │  })                                  │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Process Message Locally             │
    │  (No API call - Frontend logic)      │
    │                                      │
    │  Check keywords:                     │
    │  - "upload" → Info about upload      │
    │  - "report" → Info about reports     │
    │  - "help" → Show help menu           │
    │  - default → General guidance        │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Generate AI Response                │
    │  messages.push({                     │
    │    role: 'assistant',                │
    │    content: aiResponse               │
    │  })                                  │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Display Chat Messages               │
    │  ┌────────────────────────────────┐  │
    │  │ 👤 User: How do I upload?     │  │
    │  │ 🤖 AI: To upload an image...   │  │
    │  └────────────────────────────────┘  │
    └──────────────────────────────────────┘
                    ↓
                  [END]
```

---

## 🎓 EXAMPLES PAGE WORKFLOW

```
    User clicks "Examples" in navigation
                    ↓
    ┌──────────────────────────────────────┐
    │  Examples Component Loads            │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Fetch Example Data from Backend     │
    │  - GET /api/reports/ (3 examples)    │
    │  - GET /api/sonography/analyses      │
    │    (3 example analyses)              │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Display Tabbed Interface            │
    │  ┌──────────────────────────────┐    │
    │  │ [Reports] [Image Analyses]   │    │
    │  └──────────────────────────────┘    │
    └──────────────────────────────────────┘
                    ↓
    User clicks "Reports" tab
                    ↓
    ┌──────────────────────────────────────┐
    │  Show 3 Example Reports              │
    │  ┌────────────────────────────────┐  │
    │  │ 📄 Abdominal Ultrasound        │  │
    │  │ Patient: P001                  │  │
    │  │ Findings: Liver normal...      │  │
    │  ├────────────────────────────────┤  │
    │  │ 📄 Obstetric Ultrasound        │  │
    │  │ Patient: P002                  │  │
    │  │ Findings: Fetal biometry...    │  │
    │  ├────────────────────────────────┤  │
    │  │ 📄 Thyroid Ultrasound          │  │
    │  │ Patient: P003                  │  │
    │  │ Findings: Right lobe nodule... │  │
    │  └────────────────────────────────┘  │
    └──────────────────────────────────────┘
                    ↓
    User clicks "Image Analyses" tab
                    ↓
    ┌──────────────────────────────────────┐
    │  Show 3 Example Analyses             │
    │  ┌────────────────────────────────┐  │
    │  │ 🖼️ Liver Ultrasound            │  │
    │  │ Findings: Normal liver...      │  │
    │  ├────────────────────────────────┤  │
    │  │ 🖼️ Kidney Scan                 │  │
    │  │ Findings: Normal kidney...     │  │
    │  ├────────────────────────────────┤  │
    │  │ 🖼️ Fetal Scan                  │  │
    │  │ Findings: Normal anatomy...    │  │
    │  └────────────────────────────────┘  │
    └──────────────────────────────────────┘
                    ↓
                  [END]
```

---

## 🏗️ SYSTEM ARCHITECTURE FLOW

```
┌────────────────────────────────────────────────────────────────────┐
│                                                                    │
│                        USER'S BROWSER                              │
│                                                                    │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │                    REACT APPLICATION                         │ │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐            │ │
│  │  │ Dashboard  │  │  Viewer    │  │  Reports   │            │ │
│  │  └──────┬─────┘  └──────┬─────┘  └──────┬─────┘            │ │
│  │         │                │                │                  │ │
│  │         └────────────────┴────────────────┘                  │ │
│  │                          │                                   │ │
│  │                  ┌───────┴────────┐                         │ │
│  │                  │   api.ts       │                         │ │
│  │                  │ (Axios Client) │                         │ │
│  │                  └───────┬────────┘                         │ │
│  └────────────────────────────┬───────────────────────────────┘ │
│                               │                                  │
└───────────────────────────────┼──────────────────────────────────┘
                                │
                        HTTP Requests
                        (JSON/FormData)
                                │
                                ▼
┌───────────────────────────────────────────────────────────────────┐
│                      FASTAPI SERVER                               │
│                      (Port 8000)                                  │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                      main.py                                │ │
│  │  - CORS Middleware                                          │ │
│  │  - Route Registration                                       │ │
│  │  - Error Handling                                           │ │
│  └────────────┬────────────────────────────┬───────────────────┘ │
│               │                            │                     │
│               ▼                            ▼                     │
│  ┌────────────────────┐      ┌────────────────────┐            │
│  │  sonography.py     │      │  reports.py        │            │
│  │  - /upload         │      │  - /generate       │            │
│  │  - /analyses       │      │  - /              │            │
│  │  - /status         │      │  - /{id}           │            │
│  └─────────┬──────────┘      └─────────┬──────────┘            │
│            │                           │                        │
│            ▼                           ▼                        │
│  ┌────────────────────┐      ┌────────────────────┐            │
│  │   ai_agent.py      │      │ report_generator   │            │
│  │                    │      │      .py           │            │
│  │  - process_image() │      │ - generate_report()│            │
│  │  - AI fallback     │      │ - get_reports()    │            │
│  └─────────┬──────────┘      └────────────────────┘            │
│            │                                                    │
│            │ AI API Calls                                       │
│            │                                                    │
└────────────┼────────────────────────────────────────────────────┘
             │
   ┌─────────┴─────────┐
   │                   │
   ▼                   ▼
┌─────────┐     ┌─────────────┐     ┌──────────┐
│ Google  │     │ Anthropic   │     │ OpenAI   │
│ Gemini  │     │ Claude      │     │ GPT-4    │
│ (FREE)  │     │ (Paid)      │     │ (Paid)   │
└─────────┘     └─────────────┘     └──────────┘
  Primary          Backup            Backup
```

---

## 📦 DATA STORAGE FLOW

```
┌────────────────────────────────────────────────────────────────────┐
│                    IN-MEMORY STORAGE                               │
└────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────┐
│  AIAgent Class                      │
│                                     │
│  self.analyses = [                  │
│    {                                │
│      analysis_id: "abc-123",        │
│      filename: "liver.png",         │
│      findings: "...",               │
│      ...                            │
│    },                               │
│    {...},                           │
│    {...}                            │
│  ]                                  │
└─────────────────────────────────────┘
         ▲               │
         │               │
         │               ▼
    ┌────┴────┐    ┌─────────┐
    │ Upload  │    │  GET    │
    │ Image   │    │ /analyses│
    └─────────┘    └─────────┘


┌─────────────────────────────────────┐
│  ReportGenerator Class              │
│                                     │
│  self.reports = [                   │
│    {                                │
│      id: "xyz-789",                 │
│      patient_id: "P001",            │
│      content: "...",                │
│      findings: "...",               │
│      created_at: "2025-10-28",      │
│      status: "completed"            │
│    },                               │
│    {...},                           │
│    {...}                            │
│  ]                                  │
└─────────────────────────────────────┘
         ▲               │
         │               │
         │               ▼
    ┌────┴─────┐   ┌──────────┐
    │ Generate │   │   GET    │
    │  Report  │   │ /reports │
    └──────────┘   └──────────┘

⚠️  Note: Data persists only while server is running
    Restart server = Data resets to example data only
```

---

## 🔄 ERROR HANDLING FLOW

```
┌────────────────────────────────────────────────────────────────────┐
│                    ERROR SCENARIOS                                 │
└────────────────────────────────────────────────────────────────────┘

    User uploads invalid file (e.g., PDF)
                    ↓
    ┌──────────────────────────────────────┐
    │  Backend: Validate File Type         │
    │  if not file.content_type.           │
    │     startswith('image/'):            │
    │     raise HTTPException(400)         │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Return Error Response               │
    │  {                                   │
    │    status_code: 400,                 │
    │    detail: "Invalid file type..."    │
    │  }                                   │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Frontend Catches Error              │
    │  catch (error) {                     │
    │    setError(error.message)           │
    │    showErrorMessage()                │
    │  }                                   │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Display Error to User               │
    │  ❌ Invalid file type. Please        │
    │     upload an image file.            │
    └──────────────────────────────────────┘


    All AI Providers Fail
                    ↓
    ┌──────────────────────────────────────┐
    │  Try Google Gemini → Failed          │
    │  Try Anthropic Claude → Failed       │
    │  Try OpenAI GPT-4 → Failed           │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Return Detailed Error Summary       │
    │  "⚠️ AI Analysis Temporarily         │
    │   Unavailable                        │
    │                                      │
    │   All AI providers encountered       │
    │   errors:                            │
    │   • Google Gemini: quota exceeded    │
    │   • Anthropic: auth failed           │
    │   • OpenAI: quota exceeded           │
    │                                      │
    │   Solutions: ..."                    │
    └──────────────────────────────────────┘
                    ↓
    ┌──────────────────────────────────────┐
    │  Image Still Stored Successfully     │
    │  User can try again later            │
    └──────────────────────────────────────┘
```

---

**Last Updated:** October 28, 2025
**Version:** 1.0.0
