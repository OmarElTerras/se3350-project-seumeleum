import React, { useState, useEffect } from 'react';
import DemoApp from './CalenderEmp'

function EmployeePage() {
  const [currentPage, setCurrentPage] = useState('clockInClockOut');
  const [clockInTime, setClockInTime] = useState(null);
  const [clockOutTime, setClockOutTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState('');
  const [hoursRecords, setHoursRecords] = useState([]);

  const employeeId = '12345'; // Ensure this matches the format expected by your backend.

  useEffect(() => {
    fetchHours(employeeId);
  }, []);

  const clockIn = () => {
    const currentTime = new Date();
    setClockInTime(currentTime);
    setClockOutTime(null);
    setElapsedTime('');
  };

  const clockOut = async () => {
    const currentTime = new Date();
    setClockOutTime(currentTime);
    if (clockInTime) {
      const elapsed = (currentTime - clockInTime) / 1000 / 60 / 60;
      setElapsedTime(elapsed.toFixed(2) + ' hours');
      await recordHours(employeeId, clockInTime, currentTime);
      fetchHours(employeeId);
    }
  };

  const recordHours = async (employeeId, clockInTime, clockOutTime) => {
    try {
      const response = await fetch('http://localhost:3000/api/hours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId,
          clockIn: clockInTime.toISOString(),
          clockOut: clockOutTime.toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed to record hours');
      await fetchHours(employeeId); // Refresh the records after a successful POST.
    } catch (err) {
      console.error('Error recording hours:', err);
    }
  };

  const fetchHours = async (employeeId) => {
    try {
      const response = await fetch(`http://localhost:3000/api/hours/${employeeId}`);
      if (!response.ok) throw new Error('Failed to fetch hours');
      const records = await response.json();
      setHoursRecords(records);
    } catch (err) {
      console.error('Error fetching hours:', err);
    }
  };



  const navigate = (page) => {
    setCurrentPage(page.toLowerCase());
    setCurrentPage(page);
  };

  return (
    <div className='employee-page'>
      <div className="navigation-tabs">
        <button onClick={() => navigate('calendar')}>Calendar</button>
        <button onClick={() => navigate('clockInClockOut')}>Clock In/Out</button>
      </div>
      
      {currentPage === 'calendar' && (
        <DemoApp />
      )}

      {currentPage === 'clockInClockOut' && (
  <div>
    <button onClick={clockIn}>Clock In</button>
    <button onClick={clockOut} disabled={!clockInTime}>Clock Out</button>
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