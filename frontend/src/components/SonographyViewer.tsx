/**
 * Sonography Viewer Component
 * Upload and view sonography images with patient information
 */
import React, { useState } from 'react';
import { uploadImage } from '../services/api';

const SonographyViewer: React.FC = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [uploading, setUploading] = useState<boolean>(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    
    // Patient Information
    const [patientInfo, setPatientInfo] = useState({
        patientId: '',
        patientName: '',
        age: '',
        gender: 'Male',
        dateOfScan: new Date().toISOString().split('T')[0],
        referringPhysician: '',
        organ: '',
        view: ''
    });

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                setError('Please select a valid image file');
                return;
            }
            
            setSelectedFile(file);
            setError(null);
            
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            setError('Please select an image first');
            return;
        }

        setUploading(true);
        setError(null);
        
        try {
            const formData = new FormData();
            formData.append('file', selectedFile);
            
            const response = await uploadImage(formData);
            setResult(response);
            alert('Image uploaded and processed successfully!');
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Upload failed';
            setError(errorMessage);
        } finally {
            setUploading(false);
        }
    };

    const handleReset = () => {
        setSelectedFile(null);
        setPreview(null);
        setResult(null);
        setError(null);
        setPatientInfo({
            patientId: '',
            patientName: '',
            age: '',
            gender: 'Male',
            dateOfScan: new Date().toISOString().split('T')[0],
            referringPhysician: '',
            organ: '',
            view: ''
        });
    };
    
    const generateReport = () => {
        if (!result?.result?.findings) return '';
        
        const findings = result.result.findings;
        
        // Generate professional report format
        const report = `
╔════════════════════════════════════════════════════════════════╗
║              SONOGRAPHY ANALYSIS REPORT                        ║
╚════════════════════════════════════════════════════════════════╝

📋 PATIENT INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Patient ID:            ${patientInfo.patientId || 'Not Provided'}
Patient Name:          ${patientInfo.patientName || 'Not Provided'}
Age:                   ${patientInfo.age ? patientInfo.age + ' years' : 'Not Provided'}
Gender:                ${patientInfo.gender}
Date of Scan:          ${patientInfo.dateOfScan}
Referring Physician:   ${patientInfo.referringPhysician || 'Not Provided'}

🔬 EXAMINATION DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Organ:                 ${patientInfo.organ || 'Not Specified'}
View:                  ${patientInfo.view || 'Not Specified'}
Analysis ID:           ${result.result?.analysis_id}
Image File:            ${result.result?.filename}

🤖 AI ANALYSIS FINDINGS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${findings}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Report Generated: ${new Date().toLocaleString()}
System: Sonography AI Dashboard v1.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        `.trim();
        
        return report;
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{
                background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                color: 'white',
                padding: '30px',
                borderRadius: '10px',
                marginBottom: '30px'
            }}>
                <h1 style={{ margin: '0 0 10px 0' }}>🏥 Sonography Analysis Report Generator</h1>
                <p style={{ margin: 0, opacity: 0.9 }}>
                    Enter patient information, upload ultrasound image, and generate professional medical report
                </p>
            </div>

            <div style={{
                background: 'white',
                padding: '30px',
                borderRadius: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                marginBottom: '20px'
            }}>
                {/* Patient Information Form */}
                <h2 style={{ color: '#007bff', marginTop: 0, marginBottom: '20px' }}>
                    👤 Patient Information
                </h2>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginBottom: '30px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                            Patient ID <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={patientInfo.patientId}
                            onChange={(e) => setPatientInfo({...patientInfo, patientId: e.target.value})}
                            placeholder="e.g., P12345"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ced4da',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                            Patient Name <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={patientInfo.patientName}
                            onChange={(e) => setPatientInfo({...patientInfo, patientName: e.target.value})}
                            placeholder="e.g., John Doe"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ced4da',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                            Age
                        </label>
                        <input
                            type="number"
                            value={patientInfo.age}
                            onChange={(e) => setPatientInfo({...patientInfo, age: e.target.value})}
                            placeholder="e.g., 45"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ced4da',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                            Gender
                        </label>
                        <select
                            value={patientInfo.gender}
                            onChange={(e) => setPatientInfo({...patientInfo, gender: e.target.value})}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ced4da',
                                fontSize: '14px'
                            }}
                        >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                            Date of Scan
                        </label>
                        <input
                            type="date"
                            value={patientInfo.dateOfScan}
                            onChange={(e) => setPatientInfo({...patientInfo, dateOfScan: e.target.value})}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ced4da',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                            Referring Physician
                        </label>
                        <input
                            type="text"
                            value={patientInfo.referringPhysician}
                            onChange={(e) => setPatientInfo({...patientInfo, referringPhysician: e.target.value})}
                            placeholder="e.g., Dr. Smith"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ced4da',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                            Organ
                        </label>
                        <input
                            type="text"
                            value={patientInfo.organ}
                            onChange={(e) => setPatientInfo({...patientInfo, organ: e.target.value})}
                            placeholder="e.g., Right Kidney"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ced4da',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                            View
                        </label>
                        <input
                            type="text"
                            value={patientInfo.view}
                            onChange={(e) => setPatientInfo({...patientInfo, view: e.target.value})}
                            placeholder="e.g., Sagittal view"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ced4da',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                </div>

                <hr style={{ margin: '30px 0', border: 'none', borderTop: '2px solid #dee2e6' }} />

                {/* Image Upload Section */}
                <h2 style={{ color: '#28a745', marginBottom: '20px' }}>📸 Upload Ultrasound Image</h2>
                <div style={{ marginBottom: '20px' }}>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        style={{
                            display: 'block',
                            width: '100%',
                            padding: '15px',
                            marginBottom: '20px',
                            border: '2px dashed #28a745',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            background: '#f8f9fa'
                        }}
                    />
                </div>

                {/* Preview Section */}
                {preview && (
                    <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                        <h3 style={{ color: '#6c757d' }}>Image Preview:</h3>
                        <img 
                            src={preview} 
                            alt="Preview" 
                            style={{
                                maxWidth: '100%',
                                maxHeight: '400px',
                                border: '2px solid #dee2e6',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                            }}
                        />
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div style={{
                        background: '#f8d7da',
                        color: '#721c24',
                        padding: '15px',
                        borderRadius: '5px',
                        marginBottom: '20px',
                        border: '1px solid #f5c6cb'
                    }}>
                        ⚠️ {error}
                    </div>
                )}

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '20px' }}>
                    <button
                        onClick={handleUpload}
                        disabled={!selectedFile || uploading}
                        style={{
                            background: selectedFile && !uploading ? '#28a745' : '#6c757d',
                            color: 'white',
                            border: 'none',
                            padding: '15px 40px',
                            borderRadius: '8px',
                            fontSize: '16px',
                            cursor: selectedFile && !uploading ? 'pointer' : 'not-allowed',
                            fontWeight: 'bold',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                        }}
                    >
                        {uploading ? '⏳ Analyzing...' : '� Upload & Generate Report'}
                    </button>
                    
                    <button
                        onClick={handleReset}
                        style={{
                            background: '#dc3545',
                            color: 'white',
                            border: 'none',
                            padding: '15px 40px',
                            borderRadius: '8px',
                            fontSize: '16px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                        }}
                    >
                        🔄 Reset All
                    </button>
                </div>
            </div>

            {/* Generated Report Section */}
            {result && (
                <div style={{
                    background: 'white',
                    padding: '30px',
                    borderRadius: '10px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    marginTop: '20px'
                }}>
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        marginBottom: '20px'
                    }}>
                        <h2 style={{ color: '#28a745', margin: 0 }}>
                            ✅ Generated Medical Report
                        </h2>
                        <button
                            onClick={() => {
                                const reportText = generateReport();
                                navigator.clipboard.writeText(reportText);
                                alert('Report copied to clipboard!');
                            }}
                            style={{
                                background: '#007bff',
                                color: 'white',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontWeight: 'bold'
                            }}
                        >
                            📋 Copy Report
                        </button>
                    </div>
                    
                    <div style={{
                        background: '#f8f9fa',
                        padding: '25px',
                        borderRadius: '8px',
                        border: '1px solid #dee2e6',
                        whiteSpace: 'pre-wrap',
                        fontFamily: 'Consolas, Monaco, monospace',
                        fontSize: '13px',
                        lineHeight: '1.8',
                        maxHeight: '600px',
                        overflow: 'auto',
                        color: '#212529'
                    }}>
                        {generateReport()}
                    </div>
                    
                    <div style={{ 
                        marginTop: '20px', 
                        display: 'flex', 
                        gap: '10px',
                        justifyContent: 'center'
                    }}>
                        <button
                            onClick={() => window.print()}
                            style={{
                                background: '#17a2b8',
                                color: 'white',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontSize: '14px'
                            }}
                        >
                            🖨️ Print Report
                        </button>
                        <button
                            onClick={() => {
                                const blob = new Blob([generateReport()], { type: 'text/plain' });
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = `Sonography_Report_${patientInfo.patientId || 'Unknown'}_${new Date().toISOString().split('T')[0]}.txt`;
                                a.click();
                            }}
                            style={{
                                background: '#28a745',
                                color: 'white',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontSize: '14px'
                            }}
                        >
                            💾 Download Report
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SonographyViewer;