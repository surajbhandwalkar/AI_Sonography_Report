/**
 * Main App Component
 * Routes and navigation for the Sonography Dashboard
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import SonographyViewer from './components/SonographyViewer';
import ReportGenerator from './components/ReportGenerator';
import ChatInterface from './components/ChatInterface';
import Examples from './components/Examples';
import './styles/App.css';

const App: React.FC = () => {
    return (
        <Router>
            <div className="App">
                {/* Navigation Bar */}
                <nav style={{
                    background: '#2c3e50',
                    padding: '15px 0',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <div style={{
                        maxWidth: '1200px',
                        margin: '0 auto',
                        display: 'flex',
                        gap: '20px',
                        alignItems: 'center',
                        padding: '0 20px'
                    }}>
                        <Link to="/" style={{
                            color: 'white',
                            textDecoration: 'none',
                            fontSize: '20px',
                            fontWeight: 'bold',
                            marginRight: 'auto'
                        }}>
                            🏥 Sonography Dashboard
                        </Link>
                        <Link to="/" style={{
                            color: 'white',
                            textDecoration: 'none',
                            padding: '8px 16px',
                            borderRadius: '4px',
                            transition: 'background 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#34495e'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                            Dashboard
                        </Link>
                        <Link to="/viewer" style={{
                            color: 'white',
                            textDecoration: 'none',
                            padding: '8px 16px',
                            borderRadius: '4px',
                            transition: 'background 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#34495e'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                            Viewer
                        </Link>
                        <Link to="/reports" style={{
                            color: 'white',
                            textDecoration: 'none',
                            padding: '8px 16px',
                            borderRadius: '4px',
                            transition: 'background 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#34495e'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                            Reports
                        </Link>
                        <Link to="/chat" style={{
                            color: 'white',
                            textDecoration: 'none',
                            padding: '8px 16px',
                            borderRadius: '4px',
                            transition: 'background 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#34495e'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                            Chat
                        </Link>
                        <Link to="/examples" style={{
                            color: 'white',
                            textDecoration: 'none',
                            padding: '8px 16px',
                            borderRadius: '4px',
                            background: '#e74c3c',
                            transition: 'background 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#c0392b'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#e74c3c'}
                        >
                            📚 Examples
                        </Link>
                    </div>
                </nav>

                {/* Main Content */}
                <Routes>
                    {/* Main dashboard route */}
                    <Route path="/" element={<Dashboard />} />
                    
                    {/* Sonography viewer route */}
                    <Route path="/viewer" element={<SonographyViewer />} />
                    
                    {/* Report generator route */}
                    <Route path="/reports" element={<ReportGenerator />} />
                    
                    {/* Chat interface route */}
                    <Route path="/chat" element={<ChatInterface />} />
                    
                    {/* Examples route */}
                    <Route path="/examples" element={<Examples />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;