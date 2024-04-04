import React, { useState, useEffect } from 'react';
import './AddClient.css'; // Assuming the CSS is saved in AddClient.css

const emojiMap = {
  '😀': '1',
  '😂': '2',
  '🥰': '3',
};

function AddClient() {
  const [user, setUser] = useState(null);
  const [clientUsername, setClientUsername] = useState('');
  const [passwordEmojis, setPasswordEmojis] = useState([]);
  const [clients, setClients] = useState([]); // New state for storing clients
  const [isLoading, setIsLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/usercheck')
      .then((response) => response.json())
      .then((data) => {
        setUser(data);
        setIsLoading(false);
        // Fetch clients after getting the user
        fetchClients(data.username);
      })
      .catch((error) => {
        console.error('Error fetching user:', error);
        setIsLoading(false);
      });
  }, []);



  
  // Function to fetch clients
  const fetchClients = (username) => {
    fetch(`http://localhost:3000/api/getClients/${username}`) // Update endpoint as necessary
      .then((response) => response.json())
      .then((data) => setClients(data.clients))
      .catch((error) => console.error('Error fetching clients:', error));
  };


  const handleEmojiClick = (emoji) => {
    if (passwordEmojis.length==8) {
      setPasswordEmojis([...passwordEmojis, emoji]);
    }else{
        setSuccessMessage('Please Make the password 8 emojis');
    }
  };

  const convertEmojisToNumbers = (emojis) => emojis.map((emoji) => emojiMap[emoji]).join('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!clientUsername || passwordEmojis.length === 0) {
        setSuccessMessage('Please fill all fields'); // You can also replace this with in-component messaging if preferred
      return;
    }
    const convertedPassword = convertEmojisToNumbers(passwordEmojis);

    // Replace with your actual fetch request
    fetch('http://localhost:3000/api/addClient', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: user.username,
        clientUsername,
        clientPassword: convertedPassword,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        setSuccessMessage('Client added successfully'); // Update success message state
        fetchClients(user.username); // Refresh client list
        // Optional: Clear the form fields
        setClientUsername('');
        setPasswordEmojis([]);
      })
      .catch((error) => {
        console.error('Error adding client:', error);
        setSuccessMessage('Failed to add client.'); // Update success message state to reflect failure
      });
  };

  if (isLoading) return <p>Loading...</p>;
  if (!user) return <p>User not found</p>;
  // The rest of the component remains unchanged...

  return (
    <div className="formApp_container">
    <h2>Add Client</h2>
    <form onSubmit={handleSubmit} className="formApp_formGroup">
        <label className="formApp_label" htmlFor="clientUsername">Client Username:</label>
        <input
          className="formApp_input"
          type="text"
          value={clientUsername}
          onChange={(e) => setClientUsername(e.target.value)}
          placeholder="Client Username"
          id="clientUsername"
          required
        />
         <label className="formApp_label" htmlFor="clientUsername">Password:</label>
        <div>
            {passwordEmojis.map((emoji, index) => (
            <span key={index}>{emoji}</span>
          ))}
        </div>
        <div className="formApp_label">
          {Object.keys(emojiMap).map((emoji) => (
            <button type="button" className="formApp_button" key={emoji} onClick={() => handleEmojiClick(emoji)}>
              {emoji}
            </button>
          ))}
        </div>
        <button type="submit" className="formApp_uploadButton">Add Client</button>
      </form>
    {clients.length > 0 && (
      <div className="formApp_htmlContent">
        <h3>Loved Ones:</h3>
        <ul>
          {clients.map((client, index) => (
            <li key={index}>{client[0]} {/* Display client username */}</li>
          ))}
        </ul>
      </div>
    )}
    {successMessage && <p>{successMessage}</p>}
  </div>
  );  
}

export default AddClient;





