import React, { useState } from 'react';
import axios from 'axios';

interface Message {
    sender: 'user' | 'assistant';
    text: string;
    timestamp: Date;
}

const ChatInterface: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            sender: 'assistant',
            text: 'Hello! I\'m your Sonography AI Assistant. You can ask me about:\n\n• Sonography procedures and techniques\n• Report interpretation\n• Patient preparation\n• Equipment usage\n• Medical terminology\n\nHow can I help you today?',
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (input.trim() && !isLoading) {
            const userMessage: Message = { 
                sender: 'user', 
                text: input,
                timestamp: new Date()
            };
            
            setMessages(prev => [...prev, userMessage]);
            const userInput = input;
            setInput('');
            setIsLoading(true);

            try {
                // Call AI service for real response
                const response = await axios.post('http://localhost:8000/api/chat', {
                    message: userInput,
                    history: messages.slice(-5) // Send last 5 messages for context
                });

                const aiMessage: Message = {
                    sender: 'assistant',
                    text: response.data.response || 'I apologize, I couldn\'t process that request.',
                    timestamp: new Date()
                };
                
                setMessages(prev => [...prev, aiMessage]);
            } catch (error) {
                console.error('Chat error:', error);
                
                // Fallback to helpful response when backend isn't configured
                const fallbackMessage: Message = {
                    sender: 'assistant',
                    text: generateFallbackResponse(userInput),
                    timestamp: new Date()
                };
                
                setMessages(prev => [...prev, fallbackMessage]);
            } finally {
                setIsLoading(false);
            }
        }
    };

    const generateFallbackResponse = (userInput: string): string => {
        const input = userInput.toLowerCase();
        
        // Provide helpful responses based on common questions
        if (input.includes('hello') || input.includes('hi')) {
            return 'Hello! How can I assist you with sonography today?';
        }
        
        if (input.includes('upload') || input.includes('image')) {
            return 'To upload a sonography image:\n1. Go to the "Viewer" page\n2. Click "Choose File" and select your image\n3. Click "Upload Image"\n4. The system will analyze it and provide results';
        }
        
        if (input.includes('report')) {
            return 'To generate a report:\n1. Go to the "Reports" page\n2. Fill in the Patient ID\n3. Add examination content and findings\n4. Click "Generate Report"\n\nYou can also view all reports on the Dashboard.';
        }
        
        if (input.includes('example')) {
            return 'Check out the Examples page (red button in navigation) to see:\n• 3 sample medical reports (Abdominal, Obstetric, Thyroid)\n• 3 sample image analyses (Liver, Kidney, Fetal)\n\nThese can serve as templates for your own data!';
        }
        
        if (input.includes('help')) {
            return 'I can help you with:\n\n📤 Image Upload: How to upload and analyze sonography images\n📝 Report Generation: Creating and managing reports\n📚 Examples: Viewing sample data\n🔍 Navigation: Finding features in the application\n\nWhat would you like to know more about?';
        }
        
        // General helpful response
        return `I understand you're asking about: "${userInput}"\n\nHere's what you can do in this application:\n\n• View Dashboard - See all reports and statistics\n• Upload Images - Analyze sonography images\n• Generate Reports - Create medical reports\n• View Examples - See sample data\n\nFor AI-powered responses, configure an API key in the backend .env file. Would you like to know more about any of these features?`;
    };

    return (
        <div style={{ 
            padding: '20px', 
            maxWidth: '1000px', 
            margin: '0 auto',
            height: 'calc(100vh - 100px)',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header */}
            <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: '30px',
                borderRadius: '15px 15px 0 0',
                color: 'white',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}>
                <h1 style={{ margin: '0 0 10px 0', fontSize: '2rem' }}>💬 Chat Assistant</h1>
                <p style={{ margin: 0, fontSize: '1rem', opacity: 0.95 }}>
                    Ask me anything about sonography procedures, reports, or using this application
                </p>
            </div>

            {/* Messages Container */}
            <div style={{
                flex: 1,
                background: '#f8f9fa',
                padding: '20px',
                overflowY: 'auto',
                borderLeft: '1px solid #dee2e6',
                borderRight: '1px solid #dee2e6',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px'
            }}>
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        style={{
                            display: 'flex',
                            justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                            animation: 'slideIn 0.3s ease'
                        }}
                    >
                        <div style={{
                            maxWidth: '70%',
                            padding: '15px 20px',
                            borderRadius: msg.sender === 'user' ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
                            background: msg.sender === 'user' 
                                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                : 'white',
                            color: msg.sender === 'user' ? 'white' : '#2c3e50',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            whiteSpace: 'pre-line',
                            lineHeight: '1.6'
                        }}>
                            <div style={{ 
                                fontSize: '0.75rem', 
                                opacity: 0.7,
                                marginBottom: '5px',
                                fontWeight: 'bold'
                            }}>
                                {msg.sender === 'user' ? '👤 You' : '🤖 Assistant'}
                            </div>
                            {msg.text}
                            <div style={{ 
                                fontSize: '0.7rem', 
                                opacity: 0.6,
                                marginTop: '5px',
                                textAlign: 'right'
                            }}>
                                {msg.timestamp.toLocaleTimeString()}
                            </div>
                        </div>
                    </div>
                ))}
                
                {isLoading && (
                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                        <div style={{
                            padding: '15px 20px',
                            borderRadius: '20px 20px 20px 5px',
                            background: 'white',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            color: '#666'
                        }}>
                            <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                                <div className="typing-dot" style={{ animation: 'typing 1.4s infinite' }}>●</div>
                                <div className="typing-dot" style={{ animation: 'typing 1.4s infinite 0.2s' }}>●</div>
                                <div className="typing-dot" style={{ animation: 'typing 1.4s infinite 0.4s' }}>●</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div style={{
                background: 'white',
                padding: '20px',
                borderRadius: '0 0 15px 15px',
                border: '1px solid #dee2e6',
                borderTop: '2px solid #667eea',
                display: 'flex',
                gap: '10px',
                boxShadow: '0 -2px 8px rgba(0,0,0,0.05)'
            }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                    placeholder="Type your message... (Press Enter to send)"
                    disabled={isLoading}
                    style={{
                        flex: 1,
                        padding: '12px 20px',
                        fontSize: '1rem',
                        border: '2px solid #e0e0e0',
                        borderRadius: '25px',
                        outline: 'none',
                        transition: 'border 0.3s',
                        background: isLoading ? '#f5f5f5' : 'white'
                    }}
                    onFocus={(e) => e.target.style.border = '2px solid #667eea'}
                    onBlur={(e) => e.target.style.border = '2px solid #e0e0e0'}
                />
                <button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    style={{
                        padding: '12px 30px',
                        fontSize: '1rem',
                        background: input.trim() && !isLoading 
                            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                            : '#ccc',
                        color: 'white',
                        border: 'none',
                        borderRadius: '25px',
                        cursor: input.trim() && !isLoading ? 'pointer' : 'not-allowed',
                        fontWeight: 'bold',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        boxShadow: input.trim() && !isLoading ? '0 4px 12px rgba(102, 126, 234, 0.4)' : 'none'
                    }}
                    onMouseEnter={(e) => {
                        if (input.trim() && !isLoading) {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.5)';
                        }
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = input.trim() && !isLoading 
                            ? '0 4px 12px rgba(102, 126, 234, 0.4)' 
                            : 'none';
                    }}
                >
                    {isLoading ? '⏳ Sending...' : '📤 Send'}
                </button>
            </div>

            {/* CSS for animations */}
            <style>{`
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes typing {
                    0%, 60%, 100% {
                        opacity: 0.3;
                        transform: scale(0.8);
                    }
                    30% {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
            `}</style>
        </div>
    );
};

export default ChatInterface;