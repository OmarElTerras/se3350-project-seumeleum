import React, { useState, useEffect, useRef } from 'react';
import "./ChatPage.css";

const useRecorder = () => {
    const [audioURL, setAudioURL] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [recorder, setRecorder] = useState(null);

    useEffect(() => {
        // Request permissions and set up the MediaRecorder
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ audio: true })
                .then(stream => {
                    const newRecorder = new MediaRecorder(stream);
                    newRecorder.ondataavailable = e => {
                        const url = URL.createObjectURL(e.data);
                        setAudioURL(url);
                    };
                    setRecorder(newRecorder);
                });
        }
    }, []);

    const startRecording = () => {
        if (recorder !== null && !isRecording) {
            recorder.start();
            setIsRecording(true);
        }
    };

    const stopRecording = () => {
        if (recorder !== null && isRecording) {
            recorder.stop();
            setIsRecording(false);
        }
    };
    
    const clearAudioURL = () => setAudioURL('');

    // Handle case where recording is ongoing and component unmounts
    useEffect(() => {
        return () => {
            if (isRecording) {
                recorder && recorder.stop();
            }
        };
    }, [recorder, isRecording]);
    return { audioURL, isRecording, startRecording, stopRecording, clearAudioURL };
};

const ChatPage = () => {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const { audioURL, isRecording, startRecording, stopRecording, clearAudioURL } = useRecorder();

    const sender = "user";
    const toggleRecording = () => {
        if (isRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    const sendMessage = () => {
        if (message.trim()) {
            setMessages([...messages, { type: 'text', content: message, sender }]);
            setMessage('');
        }
    };

    const sendVoiceMemo = () => {
        if (audioURL) {
            setMessages([...messages, { type: 'audio', content: audioURL, sender }]);
            clearAudioURL();
        }
    };
    const messagesEndRef = useRef(null); // Add this line

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);
// Inside your ChatPage component, locate the return statement
return (
    <div className="chat-container">
            <div className="messages-container">
                
                {messages.map((msg, index) => (
                    <div key={index} className={`message-container ${msg.sender === 'user' ? 'right' : ''}`}>
                        <p className="sender-name">{msg.sender === 'user' ? 'You' : 'Other'}</p>
                        {msg.type === 'text' ? (
                            <p className="message text-message">{msg.content}</p>
                        ) : (
                            <audio controls src={msg.content} className="message audio-message" />
                        )}
                    </div>
                ))}
                <div ref={messagesEndRef} /> {/* Invisible div at the end of your messages */}
            </div>
            
            <div className="input-container">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="message-input"
                />
                <button onClick={sendMessage} className="send-button">Send</button>
                <button onClick={toggleRecording} disabled={audioURL || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia} className="record-button">
                    {isRecording ? 'Stop Recording' : 'Record Voice'}
                </button>
                <button onClick={sendVoiceMemo} disabled={!audioURL} className="send-voice-button">
                    Send Voice Memo
                </button>
            </div>
        </div>
    );
};

export default ChatPage;