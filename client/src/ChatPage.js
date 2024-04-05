import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import "./ChatPage.css";

// Assuming useRecorder is defined in a separate file and imported here
// If not, make sure to include its definition above this component
import useRecorder  from './useRecorder';

const ChatPage = () => {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const [user, setUser] = useState({ name: '', isClient: false });
    const [isLoading, setIsLoading] = useState(true);

    const navigate = useNavigate();
    const { audioURL, isRecording, startRecording, stopRecording, clearAudioURL } = useRecorder();

    const messagesEndRef = useRef(null);
    const toggleRecording = () => {
        isRecording ? stopRecording() : startRecording();
    };
    useEffect(() => {
        const fetchUserStatus = async () => {
            try {
                const response = await fetch('http://localhost:3000/api/usercheck');
                if (response.ok) {
                    const userData = await response.json();
                    if (userData[userData.length-1]) {
                        setUser({ name: userData[0], isClient: true });
                    } else {
                        navigate('/emoji-login');
                    }
                } else {
                    throw new Error('Authentication failed');
                }
            } catch (error) {
                console.error('Failed to fetch user status:', error);
                navigate('/emoji-login');
            } finally {
                setIsLoading(false);
            }
        };

        fetchUserStatus();
    }, [navigate]);

    const sendMessage = () => {
        // Prioritize sending voice memo if available
        if (audioURL) {
            setMessages([...messages, { type: 'audio', content: audioURL, sender: 'user' }]);
            clearAudioURL(); // Clear the current audio URL after sending
        } else if (message.trim()) {
            // If there's text and no audioURL, send the text message
            setMessages([...messages, { type: 'text', content: message, sender: 'user' }]);
            setMessage('');
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    if (isLoading) {
        return <p>Loading...</p>;
    }

    return (
        <div className="chat-container">
            <div className="messages-container">
                {messages.map((msg, index) => (
                    <div key={index} className={`message-container ${msg.sender === 'user' ? 'right' : ''}`}>
                        <p className="sender-name">{msg.sender === 'user' ? user.name : 'Other'}</p>
                        {msg.type === 'text' ? (
                            <p className="message text-message">{msg.content}</p>
                        ) : (
                            <audio controls src={msg.content} className="message audio-message" />
                        )}
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            
            <div className="input-container">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="message-input"
                    disabled={isRecording} // Optionally disable input during recording
                />
                <button onClick={sendMessage} className="send-button">
                    Send
                </button>
                {/* Consider updating the UI to reflect recording state */}
                {isRecording ? (
                    <button onClick={toggleRecording} className="record-button">Stop Recording</button>
                ) : (
                    <button onClick={toggleRecording} className="record-button">Record Voice</button>
                )}
            </div>
        </div>
    )
};

export default ChatPage;
