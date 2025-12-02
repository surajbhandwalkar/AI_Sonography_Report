/**
 * Examples Component
 * Shows example reports and image analyses to demonstrate application features
 */
import React, { useEffect, useState } from 'react';
import { getReports } from '../services/api';
import axios from 'axios';

interface Report {
    id: string;
    patient_id: string;
    content: string;
    findings: string;
    created_at: string;
    status: string;
}

interface Analysis {
    analysis_id: string;
    filename: string;
    file_size: string;
    findings: string;
    upload_date: string;
    status: string;
}

const Examples: React.FC = () => {
    const [reports, setReports] = useState<Report[]>([]);
    const [analyses, setAnalyses] = useState<Analysis[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [activeTab, setActiveTab] = useState<'reports' | 'analyses'>('reports');

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch example reports
                const reportsData = await getReports();
                setReports(reportsData.reports || []);

                // Fetch example image analyses
                const analysesResponse = await axios.get('http://localhost:8000/api/sonography/analyses');
                setAnalyses(analysesResponse.data.analyses || []);
            } catch (err) {
                console.error('Error fetching examples:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <h2>Loading examples...</h2>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                padding: '40px',
                borderRadius: '15px',
                color: 'white',
                marginBottom: '30px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
            }}>
                <h1 style={{ margin: '0 0 10px 0', fontSize: '2.5rem' }}>📚 Example Data</h1>
                <p style={{ margin: 0, fontSize: '1.1rem', opacity: 0.95 }}>
                    Explore sample reports and image analyses to see how the application works
                </p>
            </div>

            {/* Tab Navigation */}
            <div style={{ marginBottom: '30px', borderBottom: '2px solid #e0e0e0' }}>
                <button
                    onClick={() => setActiveTab('reports')}
                    style={{
                        padding: '15px 30px',
                        fontSize: '1.1rem',
                        border: 'none',
                        background: activeTab === 'reports' ? '#667eea' : 'transparent',
                        color: activeTab === 'reports' ? 'white' : '#666',
                        cursor: 'pointer',
                        borderRadius: '8px 8px 0 0',
                        marginRight: '10px',
                        fontWeight: activeTab === 'reports' ? 'bold' : 'normal',
                        transition: 'all 0.3s'
                    }}
                >
                    📄 Example Reports ({reports.length})
                </button>
                <button
                    onClick={() => setActiveTab('analyses')}
                    style={{
                        padding: '15px 30px',
                        fontSize: '1.1rem',
                        border: 'none',
                        background: activeTab === 'analyses' ? '#667eea' : 'transparent',
                        color: activeTab === 'analyses' ? 'white' : '#666',
                        cursor: 'pointer',
                        borderRadius: '8px 8px 0 0',
                        fontWeight: activeTab === 'analyses' ? 'bold' : 'normal',
                        transition: 'all 0.3s'
                    }}
                >
                    🖼️ Example Image Analyses ({analyses.length})
                </button>
            </div>

            {/* Example Reports Tab */}
            {activeTab === 'reports' && (
                <div>
                    <div style={{
                        background: '#f8f9fa',
                        padding: '20px',
                        borderRadius: '10px',
                        marginBottom: '20px',
                        border: '1px solid #dee2e6'
                    }}>
                        <h3 style={{ margin: '0 0 10px 0', color: '#495057' }}>
                            ℹ️ About Example Reports
                        </h3>
                        <p style={{ margin: 0, color: '#6c757d' }}>
                            These are sample medical reports demonstrating different types of sonography examinations.
                            You can create your own reports using the "Generate Report" page.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '20px' }}>
                        {reports.map((report, index) => (
                            <div
                                key={report.id}
                                style={{
                                    background: 'white',
                                    padding: '25px',
                                    borderRadius: '12px',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    border: '1px solid #e0e0e0',
                                    transition: 'transform 0.2s, box-shadow 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                    <div>
                                        <h3 style={{ margin: '0 0 5px 0', color: '#2c3e50', fontSize: '1.3rem' }}>
                                            Example {index + 1}: Patient {report.patient_id}
                                        </h3>
                                        <div style={{ display: 'flex', gap: '15px', fontSize: '0.9rem', color: '#7f8c8d' }}>
                                            <span>📅 {formatDate(report.created_at)}</span>
                                            <span style={{
                                                background: '#28a745',
                                                color: 'white',
                                                padding: '2px 10px',
                                                borderRadius: '12px',
                                                fontSize: '0.85rem'
                                            }}>
                                                ✓ {report.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ marginBottom: '15px' }}>
                                    <h4 style={{ margin: '0 0 8px 0', color: '#34495e', fontSize: '1rem' }}>
                                        📋 Examination Details:
                                    </h4>
                                    <p style={{ margin: 0, color: '#555', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
                                        {report.content}
                                    </p>
                                </div>

                                <div>
                                    <h4 style={{ margin: '0 0 8px 0', color: '#34495e', fontSize: '1rem' }}>
                                        🔍 Clinical Findings:
                                    </h4>
                                    <div style={{
                                        background: '#f8f9fa',
                                        padding: '15px',
                                        borderRadius: '8px',
                                        border: '1px solid #dee2e6'
                                    }}>
                                        <p style={{ margin: 0, color: '#495057', lineHeight: '1.7', whiteSpace: 'pre-line' }}>
                                            {report.findings}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Example Analyses Tab */}
            {activeTab === 'analyses' && (
                <div>
                    <div style={{
                        background: '#f8f9fa',
                        padding: '20px',
                        borderRadius: '10px',
                        marginBottom: '20px',
                        border: '1px solid #dee2e6'
                    }}>
                        <h3 style={{ margin: '0 0 10px 0', color: '#495057' }}>
                            ℹ️ About Example Image Analyses
                        </h3>
                        <p style={{ margin: 0, color: '#6c757d' }}>
                            These are sample sonography image analyses showing different types of examinations.
                            You can upload your own images using the "Image Upload" page.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))' }}>
                        {analyses.map((analysis, index) => (
                            <div
                                key={analysis.analysis_id}
                                style={{
                                    background: 'white',
                                    padding: '25px',
                                    borderRadius: '12px',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    border: '1px solid #e0e0e0',
                                    transition: 'transform 0.2s, box-shadow 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                                }}
                            >
                                <div style={{ marginBottom: '15px' }}>
                                    <h3 style={{ margin: '0 0 10px 0', color: '#2c3e50', fontSize: '1.2rem' }}>
                                        🖼️ {analysis.filename}
                                    </h3>
                                    <div style={{ display: 'flex', gap: '15px', fontSize: '0.85rem', color: '#7f8c8d' }}>
                                        <span>📦 {analysis.file_size}</span>
                                        <span>📅 {formatDate(analysis.upload_date)}</span>
                                    </div>
                                    <span style={{
                                        display: 'inline-block',
                                        marginTop: '8px',
                                        background: '#28a745',
                                        color: 'white',
                                        padding: '4px 12px',
                                        borderRadius: '12px',
                                        fontSize: '0.8rem'
                                    }}>
                                        ✓ {analysis.status}
                                    </span>
                                </div>

                                <div style={{
                                    background: '#f8f9fa',
                                    padding: '15px',
                                    borderRadius: '8px',
                                    border: '1px solid #dee2e6'
                                }}>
                                    <h4 style={{ margin: '0 0 10px 0', color: '#34495e', fontSize: '0.95rem' }}>
                                        📊 Analysis Results:
                                    </h4>
                                    <p style={{ 
                                        margin: 0, 
                                        color: '#495057', 
                                        lineHeight: '1.7', 
                                        whiteSpace: 'pre-line',
                                        fontSize: '0.9rem'
                                    }}>
                                        {analysis.findings}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Empty State */}
            {activeTab === 'reports' && reports.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px', color: '#999' }}>
                    <p style={{ fontSize: '3rem', margin: '0 0 20px 0' }}>📄</p>
                    <h3>No example reports available</h3>
                    <p>Example data will appear here once initialized</p>
                </div>
            )}

            {activeTab === 'analyses' && analyses.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px', color: '#999' }}>
                    <p style={{ fontSize: '3rem', margin: '0 0 20px 0' }}>🖼️</p>
                    <h3>No example analyses available</h3>
                    <p>Example data will appear here once initialized</p>
                </div>
            )}
        </div>
    );
};

export default Examples;
