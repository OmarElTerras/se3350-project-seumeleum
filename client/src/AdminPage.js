import React, { useState } from 'react';
import Newsletter from './NewsletterSignup'; // Import the calendar management component
import Calendar from './Calendar'; // Import the PDF upload component

function AdminDashboard() {
  const [activePage, setActivePage] = useState('calendar');

  return (
    <div className="admin-dashboard">
      <nav>
        <button onClick={() => setActivePage('calendar')}>Manage Calendar</button>
        <button onClick={() => setActivePage('upload')}>Upload Newsletter</button>
      </nav>
      {activePage === 'calendar' ? <Calendar /> : <Newsletter />}
    </div>
  );
}

export default AdminDashboard;
