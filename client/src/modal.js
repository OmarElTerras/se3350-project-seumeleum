import React, { useState } from 'react';

function Modal({ isOpen, onClose, onSave, date }) {
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState(date + 'T00:00');
  const [endTime, setEndTime] = useState(date + 'T01:00');

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>Add Event</h2>
        <input
          type="text"
          placeholder="Event Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <input
          type="datetime-local"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          style={styles.input}
        />
        <input
          type="datetime-local"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          style={styles.input}
        />
        <button onClick={() => onSave(title, startTime, endTime)} style={styles.button}>Save</button>
        <button onClick={onClose} style={styles.button}>Cancel</button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000, // Ensure the overlay is on top
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  input: {
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    width: '90%',
  },
  button: {
    padding: '10px 20px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
  }
};

export default Modal;
