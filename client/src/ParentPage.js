import React, { useState } from 'react';
import FormsManager from './parentforn'; // Import the FormsManager component


function ParentPage() {
  const [activePage, setActivePage] = useState('calendar');

  // Function to render the current active page content
  const renderActivePage = () => {
    switch (activePage) {
      case 'forms':
        return <FormsManager />;
    }
  };

  return (
    <div className="admin-dashboard">
      <nav className="admin-navbar">
        <button // New button for forms manager
          className={activePage === 'forms' ? 'active' : ''} 
          onClick={() => setActivePage('forms')}
        >
          Forms Manager
        </button>
      </nav>
      {renderActivePage()}
    </div>
  );
}

export default ParentPage;





