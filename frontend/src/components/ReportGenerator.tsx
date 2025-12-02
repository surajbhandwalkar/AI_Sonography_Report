/**
 * Report Generator Component
 * Generate sonography reports with patient information
 */
import React, { useState } from 'react';
import { generateReport } from '../services/api';

const ReportGenerator: React.FC = () => {
    const [patientId, setPatientId] = useState<string>('');
    const [content, setContent] = useState<string>('');
    const [findings, setFindings] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        // Validation
        if (!patientId.trim()) {
            setError('Patient ID is required');
            return;
        }
        if (!content.trim()) {
            setError('Report content is required');
            return;
        }

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const reportData = {
                patient_id: patientId,
                content: content,
                findings: findings || 'No specific findings noted'
            };

            const response = await generateReport(reportData);
            setResult(response);
            
            // Clear form
            setPatientId('');
            setContent('');
            setFindings('');
            
            alert('Report generated successfully!');
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to generate report';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setPatientId('');
        setContent('');
        setFindings('');
        setError(null);
        setResult(null);
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '30px',
                borderRadius: '10px',
                marginBottom: '30px'
            }}>
                <h1 style={{ margin: '0 0 10px 0' }}>📝 Report Generator</h1>
                <p style={{ margin: 0, opacity: 0.9 }}>
                    Create detailed sonography examination reports
                </p>
            </div>

            <div style={{
                background: 'white',
                padding: '30px',
                borderRadius: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
                <h2>Generate New Report</h2>

                {/* Patient ID Field */}
                <div style={{ marginBottom: '20px' }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '8px',
                        fontWeight: 'bold',
                        color: '#333'
                    }}>
                        Patient ID <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        value={patientId}
                        onChange={(e) => setPatientId(e.target.value)}
                        placeholder="e.g., P001, PAT-12345"
                        style={{
                            width: '100%',
                            padding: '12px',
                            fontSize: '16px',
                            border: '1px solid #ddd',
                            borderRadius: '5px',
                            boxSizing: 'border-box'
                        }}
                    />
                </div>

                {/* Report Content Field */}
                <div style={{ marginBottom: '20px' }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '8px',
                        fontWeight: 'bold',
                        color: '#333'
                    }}>
                        Report Content <span style={{ color: 'red' }}>*</span>
                    </label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Enter detailed examination report, observations, and clinical notes..."
                        rows={6}
                        style={{
                            width: '100%',
                            padding: '12px',
                            fontSize: '16px',
                            border: '1px solid #ddd',
                            borderRadius: '5px',
                            boxSizing: 'border-box',
                            fontFamily: 'inherit',
                            resize: 'vertical'
                        }}
                    />
                </div>

                {/* Findings Field */}
                <div style={{ marginBottom: '20px' }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '8px',
                        fontWeight: 'bold',
                        color: '#333'
                    }}>
                        Clinical Findings
                    </label>
                    <textarea
                        value={findings}
                        onChange={(e) => setFindings(e.target.value)}
                        placeholder="Enter specific findings, abnormalities, or diagnostic impressions..."
                        rows={4}
                        style={{
                            width: '100%',
                            padding: '12px',
                            fontSize: '16px',
                            border: '1px solid #ddd',
                            borderRadius: '5px',
                            boxSizing: 'border-box',
                            fontFamily: 'inherit',
                            resize: 'vertical'
                        }}
                    />
                </div>

                {/* Error Message */}
                {error && (
                    <div style={{
                        background: '#f8d7da',
                        color: '#721c24',
                        padding: '15px',
                        borderRadius: '5px',
                        marginBottom: '20px'
                    }}>
                        ⚠️ {error}
                    </div>
                )}

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        style={{
                            background: loading ? '#6c757d' : '#667eea',
                            color: 'white',
                            border: 'none',
                            padding: '12px 30px',
                            borderRadius: '5px',
                            fontSize: '16px',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            fontWeight: 'bold',
                            flex: 1
                        }}
                    >
                        {loading ? '⏳ Generating...' : '📋 Generate Report'}
                    </button>
                    
                    <button
                        onClick={handleReset}
                        disabled={loading}
                        style={{
                            background: '#6c757d',
                            color: 'white',
                            border: 'none',
                            padding: '12px 30px',
                            borderRadius: '5px',
                            fontSize: '16px',
                            cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                    >
                        🔄 Reset
                    </button>
                </div>
            </div>

            {/* Success Result */}
            {result && (
                <div style={{
                    marginTop: '30px',
                    background: 'white',
                    padding: '25px',
                    borderRadius: '10px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    border: '2px solid #28a745'
                }}>
                    <h2 style={{ color: '#28a745', marginTop: 0 }}>✅ Report Generated Successfully!</h2>
                    <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px' }}>
                        <p><strong>Report ID:</strong> {result.report?.id}</p>
                        <p><strong>Patient ID:</strong> {result.report?.patient_id}</p>
                        <p><strong>Status:</strong> <span style={{
                            background: '#d4edda',
                            color: '#155724',
                            padding: '4px 12px',
                            borderRadius: '12px'
                        }}>{result.report?.status}</span></p>
                        <p><strong>Created:</strong> {new Date(result.report?.created_at).toLocaleString()}</p>
                        
                        <div style={{ marginTop: '15px' }}>
                            <strong>Content:</strong>
                            <p style={{
                                background: 'white',
                                padding: '15px',
                                borderRadius: '5px',
                                marginTop: '8px',
                                whiteSpace: 'pre-wrap'
                            }}>
                                {result.report?.content}
                            </p>
                        </div>
                        
                        <div style={{ marginTop: '15px' }}>
                            <strong>Findings:</strong>
                            <p style={{
                                background: 'white',
                                padding: '15px',
                                borderRadius: '5px',
                                marginTop: '8px',
                                whiteSpace: 'pre-wrap'
                            }}>
                                {result.report?.findings}
                            </p>
                        </div>
                    </div>
                    
                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                        <button
                            onClick={() => window.location.href = '/'}
                            style={{
                                background: '#667eea',
                                color: 'white',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontSize: '14px'
                            }}
                        >
                            📊 View Dashboard
                        </button>
                    </div>
                </div>
            )}

            {/* Instructions */}
            <div style={{
                marginTop: '30px',
                padding: '20px',
                background: '#f8f9fa',
                borderRadius: '8px'
            }}>
                <h3>📋 How to Generate a Report</h3>
                <ol>
                    <li><strong>Enter Patient ID:</strong> Unique identifier for the patient</li>
                    <li><strong>Add Report Content:</strong> Detailed examination notes and observations</li>
                    <li><strong>Add Findings (Optional):</strong> Specific diagnostic findings or impressions</li>
                    <li><strong>Click Generate:</strong> Create the report in the system</li>
                    <li><strong>View Dashboard:</strong> See the report listed on the main dashboard</li>
                </ol>
            </div>
        </div>
    );
};

export default ReportGenerator;