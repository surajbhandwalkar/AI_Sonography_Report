/**
 * Dashboard Component
 * Main dashboard view showing sonography reports overview
 */
import React, { useEffect, useState } from 'react';
import { getReports } from '../services/api';

interface Report {
    id: string;
    patient_id: string;
    content: string;
    created_at: string;
    status: string;
}

const Dashboard: React.FC = () => {
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Fetch reports when component mounts
        const fetchReports = async () => {
            try {
                const data = await getReports();
                setReports(data.reports || []);
            } catch (err) {
                setError('Failed to fetch reports');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    if (loading) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <h2>Loading dashboard...</h2>
                <p>Please wait...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ padding: '40px', textAlign: 'center', color: '#d32f2f' }}>
                <h2>Error</h2>
                <p>{error}</p>
                <button onClick={() => window.location.reload()}>Retry</button>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '30px',
                borderRadius: '10px',
                marginBottom: '30px'
            }}>
                <h1 style={{ margin: '0 0 10px 0' }}>🏥 Sonography Dashboard</h1>
                <p style={{ margin: 0, opacity: 0.9 }}>
                    AI-Powered Medical Imaging Analysis System
                </p>
            </div>

            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px',
                marginBottom: '30px'
            }}>
                <div style={{
                    background: 'white',
                    padding: '20px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#667eea' }}>📊 Total Reports</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>{reports.length}</p>
                </div>
                
                <div style={{
                    background: 'white',
                    padding: '20px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#28a745' }}>✅ Completed</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>
                        {reports.filter(r => r.status === 'completed').length}
                    </p>
                </div>
                
                <div style={{
                    background: 'white',
                    padding: '20px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#ffc107' }}>⏳ Pending</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>
                        {reports.filter(r => r.status === 'pending').length}
                    </p>
                </div>
            </div>

            <div style={{
                background: 'white',
                padding: '25px',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
                <h2 style={{ margin: '0 0 20px 0' }}>📋 Recent Reports</h2>
                
                {reports.length === 0 ? (
                    <div style={{ 
                        textAlign: 'center', 
                        padding: '40px',
                        background: '#f8f9fa',
                        borderRadius: '8px'
                    }}>
                        <p style={{ fontSize: '48px', margin: '0 0 10px 0' }}>📭</p>
                        <h3 style={{ color: '#6c757d' }}>No reports available yet</h3>
                        <p style={{ color: '#6c757d' }}>
                            Upload sonography images or generate reports to get started.
                        </p>
                        <div style={{ marginTop: '20px' }}>
                            <button 
                                onClick={() => window.location.href = '/reports'}
                                style={{
                                    background: '#667eea',
                                    color: 'white',
                                    border: 'none',
                                    padding: '12px 24px',
                                    borderRadius: '5px',
                                    fontSize: '16px',
                                    cursor: 'pointer',
                                    marginRight: '10px'
                                }}
                            >
                                Generate Report
                            </button>
                            <button 
                                onClick={() => window.location.href = '/viewer'}
                                style={{
                                    background: '#28a745',
                                    color: 'white',
                                    border: 'none',
                                    padding: '12px 24px',
                                    borderRadius: '5px',
                                    fontSize: '16px',
                                    cursor: 'pointer'
                                }}
                            >
                                Upload Image
                            </button>
                        </div>
                    </div>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                    <th style={{ padding: '12px', textAlign: 'left' }}>Patient ID</th>
                                    <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                                    <th style={{ padding: '12px', textAlign: 'left' }}>Created</th>
                                    <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reports.map((report) => (
                                    <tr key={report.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                                        <td style={{ padding: '12px' }}>{report.patient_id}</td>
                                        <td style={{ padding: '12px' }}>
                                            <span style={{
                                                background: report.status === 'completed' ? '#d4edda' : '#fff3cd',
                                                color: report.status === 'completed' ? '#155724' : '#856404',
                                                padding: '4px 12px',
                                                borderRadius: '12px',
                                                fontSize: '14px'
                                            }}>
                                                {report.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '12px' }}>
                                            {new Date(report.created_at).toLocaleString()}
                                        </td>
                                        <td style={{ padding: '12px' }}>
                                            <button style={{
                                                background: '#667eea',
                                                color: 'white',
                                                border: 'none',
                                                padding: '6px 12px',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontSize: '14px'
                                            }}>
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div style={{
                marginTop: '30px',
                padding: '20px',
                background: '#f8f9fa',
                borderRadius: '8px',
                textAlign: 'center'
            }}>
                <h3>Quick Actions</h3>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button 
                        onClick={() => window.location.href = '/reports'}
                        style={{
                            background: '#667eea',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        📝 Generate Report
                    </button>
                    <button 
                        onClick={() => window.location.href = '/viewer'}
                        style={{
                            background: '#28a745',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        🖼️ View Images
                    </button>
                    <button 
                        onClick={() => window.location.href = '/chat'}
                        style={{
                            background: '#17a2b8',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        💬 AI Chat
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;