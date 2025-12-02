# 📚 Example Data Documentation

## Overview

The Sonography Dashboard application now includes **example data** to help you understand how the system works and what kind of information it can handle. This makes it easier to explore features without having to create everything from scratch.

---

## What's Included

### 1. 📄 Example Reports (3 samples)

The application includes **3 pre-loaded medical reports** demonstrating different types of sonography examinations:

#### Example 1: Abdominal Ultrasound
- **Patient ID:** P001
- **Type:** Complete abdominal examination
- **Organs Examined:** Liver, gallbladder, pancreas, spleen, kidneys
- **Findings:** Normal examination with detailed organ assessments
- **Date:** October 15, 2025, 9:30 AM

**What it demonstrates:**
- How to document a multi-organ examination
- Proper reporting of normal findings
- Structured format for abdominal scans

---

#### Example 2: Obstetric Ultrasound
- **Patient ID:** P002
- **Type:** Second trimester anatomy scan
- **Details:** Fetal biometry and anatomical survey
- **Findings:** Normal fetal development at 22 weeks
- **Date:** October 15, 2025, 11:45 AM

**What it demonstrates:**
- Fetal measurements and biometry
- Anatomical survey documentation
- Placental and amniotic fluid assessment
- Gestational age calculation

---

#### Example 3: Thyroid Ultrasound
- **Patient ID:** P003
- **Type:** Complete thyroid evaluation
- **Focus:** Thyroid nodule assessment
- **Findings:** Identified nodule with TIRADS classification
- **Date:** October 14, 2025, 2:20 PM

**What it demonstrates:**
- Thyroid lobe measurements
- Nodule characterization
- Doppler findings
- Clinical recommendations (FNA biopsy)
- TIRADS risk stratification

---

### 2. 🖼️ Example Image Analyses (3 samples)

The application includes **3 example image analysis results** showing different types of sonography image processing:

#### Example 1: Liver Ultrasound
- **Filename:** liver_ultrasound.png
- **Size:** 245.32 KB
- **Analysis:** Complete liver assessment
- **Findings:** Normal liver size, echogenicity, vascularity
- **Date:** October 15, 2025, 10:30 AM

**What it demonstrates:**
- Organ size measurements
- Echogenicity assessment
- Vascular evaluation
- Bile duct and gallbladder correlation

---

#### Example 2: Kidney Scan
- **Filename:** kidney_scan.jpg
- **Size:** 189.45 KB
- **Analysis:** Right kidney evaluation
- **Findings:** Normal renal anatomy and measurements
- **Date:** October 14, 2025, 3:45 PM

**What it demonstrates:**
- Renal measurements and normal ranges
- Corticomedullary differentiation
- Hydronephrosis assessment
- Doppler vascularity

---

#### Example 3: Fetal Scan
- **Filename:** fetal_scan_22weeks.png
- **Size:** 312.67 KB
- **Analysis:** Complete fetal anatomy scan
- **Findings:** Normal fetal development with biometry
- **Date:** October 13, 2025, 11:20 AM

**What it demonstrates:**
- Comprehensive fetal biometry
- Anatomical survey checklist
- Placental assessment
- Amniotic fluid quantification

---

## How to View Examples

### Option 1: Examples Page (Recommended)
1. Click the **"📚 Examples"** button in the navigation bar (red button)
2. Browse through example reports and image analyses
3. Switch between tabs to see different types of data

### Option 2: Dashboard
1. Navigate to the **Dashboard** page
2. See all example reports in the reports table
3. View statistics that include example data

### Option 3: API Endpoints
You can also access examples programmatically:

**Get all reports (includes examples):**
```
GET http://localhost:8000/api/reports/
```

**Get all image analyses (includes examples):**
```
GET http://localhost:8000/api/sonography/analyses
```

---

## Features of Example Data

### ✅ Realistic Medical Content
- Based on actual sonography examination formats
- Uses proper medical terminology
- Includes realistic measurements and findings

### ✅ Diverse Case Types
- Abdominal imaging
- Obstetric imaging
- Thyroid/small parts imaging
- Different clinical scenarios

### ✅ Complete Documentation
- Detailed examination descriptions
- Comprehensive findings
- Clinical recommendations where appropriate

### ✅ Different Timestamps
- Examples span across multiple days
- Shows date/time handling in the system

---

## Using Examples as Templates

You can use these examples as **templates** when creating your own data:

### For Reports:
1. Go to **Generate Report** page
2. Review example structure in the Examples page
3. Follow similar format for:
   - Patient ID format (P001, P002, etc.)
   - Content structure (organ/system being examined)
   - Findings format (measurements, observations)

### For Image Uploads:
1. Go to **Image Upload** page
2. Upload your sonography image
3. The system will process it similarly to the examples
4. Results will be stored and accessible

---

## API Endpoints Reference

### Reports

**Get all reports:**
```http
GET /api/reports/
```
Response includes all reports (examples + user-created)

**Get specific report:**
```http
GET /api/reports/{report_id}
```

**Create new report:**
```http
POST /api/reports/generate
Content-Type: application/json

{
  "patient_id": "P004",
  "content": "Your examination details...",
  "findings": "Your findings..."
}
```

### Image Analyses

**Get all analyses:**
```http
GET /api/sonography/analyses
```
Response includes all analyses (examples + user-uploads)

**Upload new image:**
```http
POST /api/sonography/upload
Content-Type: multipart/form-data

file: [image file]
```

**Check AI status:**
```http
GET /api/sonography/status
```

---

## Example Data Persistence

### Current Behavior (Development Mode):
- ⚠️ **Examples are stored in memory**
- Data is **reset when backend restarts**
- Examples are **automatically reloaded** on startup

### For Production:
To make data persistent:
1. Implement database storage (PostgreSQL, MongoDB, etc.)
2. Migrate example data to database on first run
3. Store user-created data alongside examples

---

## Customizing Examples

You can modify the example data by editing these files:

### Backend Files:

**Report Examples:**
```
backend/src/services/report_generator.py
```
Look for `_initialize_example_data()` method

**Image Analysis Examples:**
```
backend/src/services/ai_agent.py
```
Look for `_initialize_example_data()` method

### Steps to Modify:
1. Stop the backend server
2. Edit the example data in the files above
3. Restart the backend server
4. Refresh the frontend to see changes

---

## Benefits of Example Data

### For New Users:
- ✅ Immediately see how the application works
- ✅ Understand the expected data format
- ✅ Learn by exploring real examples
- ✅ No need to create test data manually

### For Developers:
- ✅ Easy to demonstrate features
- ✅ Testing with realistic data
- ✅ Verify UI components with content
- ✅ Show different use cases

### For Training:
- ✅ Medical terminology reference
- ✅ Report structure templates
- ✅ Examination documentation examples
- ✅ Best practices demonstration

---

## What You Can Do Now

### Explore:
1. ✅ View all 3 example reports with detailed findings
2. ✅ See 3 different types of image analyses
3. ✅ Understand different examination types
4. ✅ Learn proper documentation format

### Create:
1. ✅ Generate your own reports using the template format
2. ✅ Upload your own images for analysis
3. ✅ Build your database of examinations
4. ✅ Experiment with different content types

### Learn:
1. ✅ Study medical report structure
2. ✅ Understand sonography examination types
3. ✅ See how data flows through the system
4. ✅ Familiarize yourself with the UI

---

## Next Steps

1. **Visit the Examples Page:**
   - Click "📚 Examples" in the navigation
   - Explore all sample data

2. **Try Creating Your Own:**
   - Go to "Generate Report" to create a custom report
   - Go to "Viewer" to upload an image

3. **Check the Dashboard:**
   - See how examples appear in the overview
   - View statistics including example data

4. **Use the API:**
   - Open http://localhost:8000/docs
   - Try the API endpoints with example data

---

## Need Help?

- **Examples Not Showing?** Make sure the backend server is running
- **Want More Examples?** Edit the initialization files mentioned above
- **API Questions?** Check the interactive API docs at `/docs`
- **Feature Requests?** Let us know what examples would be helpful!

---

**Enjoy exploring the example data! 🎉**

The examples are here to help you understand the full capabilities of the Sonography Dashboard.
