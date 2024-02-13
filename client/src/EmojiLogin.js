import React, { useState, useEffect } from 'react';

const EmojiLogin = () => {
  const emojiOptions = ['😀', '😂', '🥰'];
  const [selectedEmojis, setSelectedEmojis] = useState([]);

  const handleEmojiClick = emoji => {
    if (selectedEmojis.length < 6) {
      setSelectedEmojis([...selectedEmojis, emoji]);
    }
  };

  const handleBackspace = event => {
    if (event.key === 'Backspace' && selectedEmojis.length > 0) {
      setSelectedEmojis(selectedEmojis.slice(0, -1));
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleBackspace);

    return () => {
      window.removeEventListener('keydown', handleBackspace);
    };
  }, [selectedEmojis]);

  const handleSubmit = () => {
    alert(`Logged in with: ${selectedEmojis.join(' ')}`);
  };

  return (
    
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '20px', paddingBottom: '20px', gap: '20px', minHeight: 'calc(100vh - var(--header-footer-height))' }}>
      {/* Adjust --header-footer-height to the combined height of your header and footer */}
      <br></br>
      <br></br>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}>
        
        {[...Array(6)].map((_, index) => (
          <div key={index} style={{
            padding: '30px',
            fontSize: '100px',
            display: 'inline-flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '50px',
            height: '50px',
            border: '10px solid #6a5870',
            backgroundColor: 'white',
            margin: '5px',
            borderRadius: '15px',
      
          }}>
            {selectedEmojis[index]}
            <div>
              <br />
            </div>
          </div>
          
        ))}
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '10px' }}>
        {emojiOptions.map((emoji, index) => (
          <button
            key={index}
            onClick={() => handleEmojiClick(emoji)}
            style={{ padding: '10px', fontSize: '90px', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            {emoji}
          </button>
        ))}
      </div>

      <button
  onClick={handleSubmit}
  disabled={selectedEmojis.length < 6}
  style={{
    backgroundColor: '#deafa1', // Replace with your actual color code
    color: '#f4ecdc', // Text color
    padding: '15px 30px', // Adjust the padding as necessary
    fontSize: '1.5rem', // Adjust font size as necessary
    border: 'none', // No border
    borderRadius: '30px', // Fully rounded corners (adjust as necessary)
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)', // Drop shadow
    display: 'flex', // Use flexbox for alignment
    justifyContent: 'center', // Center content horizontally
    alignItems: 'center', // Center content vertically
    cursor: 'pointer', // Pointer cursor on hover
    outline: 'none', // No outline when focused (accessibility implications)
    transition: 'background-color 0.3s ease', // Smooth transition for hover effect
    width: '250px', // Full width
    marginBottom: '20px', // Margin at the bottom
  }}
>
  <img src="./loginpic.png" alt="Login" style={{ marginRight: '10px' , height: '50px' }} /> {/* Adjust path as necessary */}
  Log In
</button>
    </div>
    
    
  );
};

export default EmojiLogin;
