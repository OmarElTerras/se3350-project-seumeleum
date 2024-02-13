// DemoApp.js
import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import Modal from './modal.js'; // Import the Modal component
import './Calendar.css';

function DemoApp() {
  const [events, setEvents] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);

  const handleDateClick = (arg) => {
    // Open the modal and pass the clicked date as the default date
    setModalOpen({ date: arg.dateStr });
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const saveEvent = (title, start, end) => {
    if (!title || !start || !end) {
      alert('Please fill in all fields.');
      return;
    }
    const newEvent = {
      id: Date.now(),
      title,
      start,
      end,
    };
    setEvents((currentEvents) => [...currentEvents, newEvent]);
    closeModal();
  };

  // Function to remove an event
  const handleEventClick = (clickInfo) => {
    if (window.confirm(`Are you sure you want to delete the event '${clickInfo.event.title}'?`)) {
      setEvents((currentEvents) => currentEvents.filter(event => event.id === clickInfo.event.id));
    }
  };

  return (
    <div className='my-calendar'>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          start: 'today prev,next',
          center: 'title',
          end: 'dayGridMonth timeGridWeek timeGridDay',
        }}
        height="700px"
        events={events}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
      />
      {isModalOpen && (
        <Modal
          date={isModalOpen.date}
          isOpen={Boolean(isModalOpen)}
          onClose={closeModal}
          onSave={saveEvent}
        />
      )}
    </div>
  );
}

export default DemoApp;
