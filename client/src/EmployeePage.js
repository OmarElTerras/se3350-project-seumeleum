import React, { useState, useEffect } from 'react';
import DemoApp from './CalenderEmp'
import './EmployeePage.css'

function EmployeePage() {
  const [currentPage, setCurrentPage] = useState('clockInClockOut');
  const [clockInTime, setClockInTime] = useState(null);
  const [clockOutTime, setClockOutTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState('');
  const [hoursRecords, setHoursRecords] = useState([]);
  const [username, setUsername] = useState('');


  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser && storedUser.isEmployee) {
      setUsername(storedUser.username);
      fetchHours(storedUser.username);
    }
  }, []);

  const clockIn = () => {
    const currentTime = new Date();
    setClockInTime(currentTime);
    setClockOutTime(null);
    setElapsedTime('');

  };
  
  const clockOut = async () => {
    const currentTime = new Date();
    if (clockInTime) {
      const elapsed = (currentTime - clockInTime) / 1000 / 60 / 60;
      setElapsedTime(`${elapsed.toFixed(2)} hours`);
      await recordHours(username, clockInTime, currentTime);
      fetchHours(username);
    }
    setClockOutTime(currentTime);
  };

  const recordHours = async (username, clockInTime, clockOutTime) => {
    try {
      const response = await fetch('http://localhost:3000/api/hours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          clockIn: clockInTime.toISOString(),
          clockOut: clockOutTime.toISOString(),
        }),
      });
      if (!response.ok) throw new Error('Failed to record hours');
      fetchHours(username);
    } catch (err) {
      console.error('Error recording hours:', err);
    }
  };

  const fetchHours = async (username) => {
    try {
      const response = await fetch(`http://localhost:3000/api/hours/${username}`);
      if (!response.ok) throw new Error('Failed to fetch hours');
      const records = await response.json();
      setHoursRecords(records.hours || []); 
    } catch (err) {
      console.error('Error fetching hours:', err);
    }
  };



  const navigate = (page) => {
    setCurrentPage(page.toLowerCase());
    setCurrentPage(page);
  };

  return (
    <div className="employee-page-container">
      <div className="navigation-tabs">
        <button onClick={() => navigate('calendar')}>Calendar</button>
        <button onClick={() => navigate('clockInClockOut')} className={currentPage === 'clockInClockOut' ? 'active' : ''}>
          Clock In/Out
        </button>
      </div>

      {currentPage === 'calendar' && <DemoApp />}

      {currentPage === 'clockInClockOut' && (
        <div className="employee-content">
          <button onClick={clockIn} className="clock-button">Clock In</button>
          <button onClick={clockOut} disabled={!clockInTime} className="clock-button">
            Clock Out
          </button>
          {elapsedTime && <p>Shift Length: {elapsedTime}</p>}
          <div>
            <h3>Hours Records</h3>
            {hoursRecords.map((record, index) => (
              <div key={index}>
                <p>Date: {new Date(record.clockIn).toLocaleDateString()}</p>
                <p>Hours Worked: {record.hoursWorked.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeePage;