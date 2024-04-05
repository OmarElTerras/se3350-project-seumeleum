import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ClientPage.css'; // Importing the CSS file for styling
import GamesImage from './Games.jpg'; // Importing the Games image
import ChatImage from './Chat.jpg'; // Importing the Chat image

function ClientPage({ isTextToSpeechEnabled }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const speakText = (text) => {
    if (isTextToSpeechEnabled) {
      const utterance = new SpeechSynthesisUtterance(text);
      speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    const fetchUserStatus = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('http://localhost:3000/api/usercheck');
        if (response.ok) {
          const data = await response.json();
          console.log(data); // Log to see the structure
          const isClient = data[data.length-1]; // Assuming the server can send this structure
          if (isClient) {
            console.log("SLAAAAYY");
            setUser({ name: data[0], emojiSequence: data[1], isClient }); // Assuming the first two elements are name and emojiSequence
          } else {
            navigate('/emoji-login');
          }
        } else {
          throw new Error('Failed to authenticate');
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
  

  if (isLoading) {
    return <p>Loading...</p>; // Show loading state while checking
  }

  return (
    <div className="container">
      <a href="/games">
        <div className="square" id="games"  onMouseEnter={() => speakText("Games")}>
          <h1>Games</h1>
          <img src={GamesImage} alt="Games" />
        </div>
      </a>
      <a href="/chat">
        <div className="square" id="chat"  onMouseEnter={() => speakText("Chat Room")}>
          <h1>Chat</h1>
          <img src={ChatImage} alt="Chat" />
        </div>
      </a>
    </div>
  );
}

export default ClientPage;
