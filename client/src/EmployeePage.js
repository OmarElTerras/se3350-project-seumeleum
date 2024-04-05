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
    setCurrentPage(page);
  };

return (
<div className="employee-dashboard">
  <nav className="employee-navbar">
      <button onClick={() => setCurrentPage('calendar')} className={currentPage === 'calendar' ? 'active' : ''}>Calendar</button>
      <button onClick={() => setCurrentPage('clockInClockOut')} className={currentPage === 'clockInClockOut' ? 'active' : ''}>Clock In/Out</button>
  </nav>

  <div className="employee-content">
        {currentPage === 'calendar' && <DemoApp />}

        {currentPage === 'clockInClockOut' && (
          <div className="clock-in-out-content">
              <button onClick={clockIn} className="employee-button">Clock In</button>
              <button onClick={clockOut} disabled={!clockInTime} className="employee-button">Clock Out</button>
              {elapsedTime && <p className="shift-length">Shift Length: {elapsedTime}</p>}
          </div>
      )}
  </div>
</div>
);}


export default EmployeePage;