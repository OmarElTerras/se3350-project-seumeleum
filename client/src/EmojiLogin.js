import React, { useState } from 'react';

const EmojiLogin = () => {
  // Emojis the user can pick from
  const emojiOptions = ['😀', '😂', '🥰'];
  // State to hold the selected emojis
  const [selectedEmojis, setSelectedEmojis] = useState([]);

  // Function to handle emoji selection
  const handleEmojiClick = emoji => {
    if (selectedEmojis.length < 6) {
      setSelectedEmojis([...selectedEmojis, emoji]);
    }
  };

  // Function to submit the selected emojis
  const handleSubmit = () => {
    alert(`Logged in with: ${selectedEmojis.join(' ')}`);
    // Here, you would integrate your login logic
  };

  return (
    <div>
      <div>
        {emojiOptions.map((emoji, index) => (
          <button key={index} onClick={() => handleEmojiClick(emoji)}>
            {emoji}
          </button>
        ))}
      </div>
      <div>
        {[...Array(6)].map((_, index) => (
          <span key={index} style={{ padding: '10px', fontSize: '24px' }}>
            {selectedEmojis[index] || '⬜'}
          </span>
        ))}
      </div>
      <div>
        <button onClick={handleSubmit} disabled={selectedEmojis.length < 6}>
          Log In
        </button>
      </div>
    </div>
  );
};

export default EmojiLogin;
