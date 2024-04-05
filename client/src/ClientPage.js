import React from 'react';
import './ClientPage.css'; // Importing the CSS file for styling
import GamesImage from './Games.jpg'; // Importing the Games image
import ChatImage from './Chat.jpg'; // Importing the Chat image

function ClientPage() {
  
  return (
    <div className="container">
       
      <a href="/games">
      <div className="square" id="games">
      <h1>Games</h1>
          <img src={GamesImage} alt="Games" />
      </div>
      
      </a>
      <a href="/chat">
      <div className="square" id="chat">
        <h1>Chat</h1>
        <img src={ChatImage} alt="Chat" />
      </div>
      </a>
    </div>
  );
}
export default ClientPage;
